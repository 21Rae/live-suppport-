import { GoogleGenAI, LiveServerMessage, Modality, FunctionDeclaration, Type } from '@google/genai';
import { base64ToBytes, decodeAudioData, createPcmBlob } from './audioUtils';
import { getOrderStatus, getAppointment, getAllOrders, getAllAppointments } from './mockData';

// Define tools
const tools: FunctionDeclaration[] = [
  {
    name: 'checkOrderStatus',
    description: 'Check the status of a customer order using the Order ID.',
    parameters: {
      type: Type.OBJECT,
      properties: {
        orderId: {
          type: Type.STRING,
          description: 'The unique order identifier (e.g., ORD-12345).',
        },
      },
      required: ['orderId'],
    },
  },
  {
    name: 'checkAppointment',
    description: 'Check for upcoming appointments given a date or general inquiry.',
    parameters: {
      type: Type.OBJECT,
      properties: {
        query: {
          type: Type.STRING,
          description: 'The date or keyword to search for appointments.',
        },
      },
      required: ['query'],
    },
  },
  {
    name: 'listAvailableOrders',
    description: 'List all available order IDs for the current user (mock context). Use this if the user asks what orders they have.',
    parameters: {
      type: Type.OBJECT,
      properties: {},
    }
  }
];

export class GeminiLiveService {
  private ai: GoogleGenAI;
  private inputAudioContext: AudioContext | null = null;
  private outputAudioContext: AudioContext | null = null;
  private inputNode: GainNode | null = null;
  private outputNode: GainNode | null = null;
  private sources: Set<AudioBufferSourceNode> = new Set();
  private nextStartTime = 0;
  private sessionPromise: Promise<any> | null = null; // Using any for session type as it's internal to the SDK
  private stream: MediaStream | null = null;
  private scriptProcessor: ScriptProcessorNode | null = null;
  private sourceNode: MediaStreamAudioSourceNode | null = null;

  public onStatusChange: (status: string) => void = () => {};
  public onLogMessage: (role: 'user' | 'agent' | 'system', text: string) => void = () => {};
  public onVolumeLevel: (level: number) => void = () => {}; // 0 to 1
  public onActiveItem: (itemId: string | null) => void = () => {}; // Highlights UI item

  constructor() {
    this.ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  }

  async connect() {
    try {
      this.onStatusChange('connecting');

      // Initialize Audio Contexts
      this.inputAudioContext = new (window.AudioContext || (window as any).webkitAudioContext)({ sampleRate: 16000 });
      this.outputAudioContext = new (window.AudioContext || (window as any).webkitAudioContext)({ sampleRate: 24000 });
      
      // CRITICAL: Resume audio context to prevent autoplay blocks
      await this.outputAudioContext.resume();

      this.inputNode = this.inputAudioContext.createGain();
      this.outputNode = this.outputAudioContext.createGain();
      this.outputNode.connect(this.outputAudioContext.destination);

      // Microphone Access with Echo Cancellation
      this.stream = await navigator.mediaDevices.getUserMedia({ 
        audio: {
          echoCancellation: true,
          noiseSuppression: true,
          autoGainControl: true
        }
      });
      
      this.sessionPromise = this.ai.live.connect({
        model: 'gemini-2.5-flash-native-audio-preview-09-2025',
        config: {
          responseModalities: [Modality.AUDIO],
          systemInstruction: `You are Aura, a friendly and efficient customer support agent for Aura Logistics. 
          Your voice should be warm and professional. 
          You have access to the user's order history and appointments. 
          Always check the database using tools when asked for specific details. 
          If you don't find an order, ask for the Order ID again.
          Keep responses concise and conversational, suitable for a voice call.`,
          tools: [{ functionDeclarations: tools }],
          speechConfig: {
            voiceConfig: { prebuiltVoiceConfig: { voiceName: 'Zephyr' } }, // Deep, calm voice
          },
          inputAudioTranscription: {},
          outputAudioTranscription: {},
        },
        callbacks: {
          onopen: this.handleOpen.bind(this),
          onmessage: this.handleMessage.bind(this),
          onerror: this.handleError.bind(this),
          onclose: this.handleClose.bind(this),
        },
      });

    } catch (error) {
      console.error("Connection failed:", error);
      this.onStatusChange('error');
      this.onLogMessage('system', `Connection failed: ${(error as Error).message}`);
    }
  }

  async disconnect() {
    if (this.sessionPromise) {
      try {
        const session = await this.sessionPromise;
        if (session.close) session.close();
      } catch (e) {
        console.warn("Error closing session", e);
      }
    }

    this.stopAudio();
    this.onStatusChange('disconnected');
    this.onLogMessage('system', 'Call ended.');
    this.onActiveItem(null);
  }

  setMute(muted: boolean) {
    this.onLogMessage('system', muted ? 'Microphone muted.' : 'Microphone unmuted.');
    if (this.stream) {
      this.stream.getAudioTracks().forEach(track => {
        track.enabled = !muted;
      });
    }
  }

  private stopAudio() {
    if (this.stream) {
      this.stream.getTracks().forEach(track => track.stop());
      this.stream = null;
    }
    if (this.scriptProcessor) {
      this.scriptProcessor.disconnect();
      this.scriptProcessor = null;
    }
    if (this.sourceNode) {
      this.sourceNode.disconnect();
      this.sourceNode = null;
    }
    if (this.inputAudioContext) {
      this.inputAudioContext.close();
      this.inputAudioContext = null;
    }
    if (this.outputAudioContext) {
      this.outputAudioContext.close();
      this.outputAudioContext = null;
    }
    this.sources.forEach(source => source.stop());
    this.sources.clear();
    this.nextStartTime = 0;
  }

  private handleOpen() {
    this.onStatusChange('connected');
    this.onLogMessage('system', 'Connected to Aura Agent.');

    if (!this.inputAudioContext || !this.stream) return;

    this.sourceNode = this.inputAudioContext.createMediaStreamSource(this.stream);
    this.scriptProcessor = this.inputAudioContext.createScriptProcessor(4096, 1, 1);

    this.scriptProcessor.onaudioprocess = (event) => {
      const inputData = event.inputBuffer.getChannelData(0);
      
      // Calculate volume level for visualization
      let sum = 0;
      for (let i = 0; i < inputData.length; i++) {
        sum += inputData[i] * inputData[i];
      }
      const rms = Math.sqrt(sum / inputData.length);
      this.onVolumeLevel(rms); // Update UI

      const pcmBlob = createPcmBlob(inputData);
      
      if (this.sessionPromise) {
        this.sessionPromise.then((session) => {
          session.sendRealtimeInput({ media: pcmBlob });
        });
      }
    };

    this.sourceNode.connect(this.scriptProcessor);
    this.scriptProcessor.connect(this.inputAudioContext.destination);
  }

  private async handleMessage(message: LiveServerMessage) {
    // 1. Handle Transcription
    if (message.serverContent?.outputTranscription?.text) {
      this.onLogMessage('agent', message.serverContent.outputTranscription.text);
    }
    if (message.serverContent?.turnComplete && message.serverContent?.inputTranscription?.text) {
         this.onLogMessage('user', message.serverContent.inputTranscription.text);
    }

    // 2. Handle Audio Output
    const base64Audio = message.serverContent?.modelTurn?.parts?.[0]?.inlineData?.data;
    if (base64Audio && this.outputAudioContext && this.outputNode) {
      this.nextStartTime = Math.max(this.nextStartTime, this.outputAudioContext.currentTime);
      
      const audioBytes = base64ToBytes(base64Audio);
      const audioBuffer = await decodeAudioData(audioBytes, this.outputAudioContext, 24000, 1);
      
      const source = this.outputAudioContext.createBufferSource();
      source.buffer = audioBuffer;
      source.connect(this.outputNode);
      
      source.addEventListener('ended', () => {
        this.sources.delete(source);
      });

      source.start(this.nextStartTime);
      this.nextStartTime += audioBuffer.duration;
      this.sources.add(source);
    }

    // 3. Handle Interruption
    if (message.serverContent?.interrupted) {
      this.onLogMessage('system', 'Agent interrupted.');
      this.sources.forEach(source => {
        source.stop();
        this.sources.delete(source);
      });
      this.nextStartTime = 0;
    }

    // 4. Handle Tool Calls
    if (message.toolCall) {
      for (const fc of message.toolCall.functionCalls) {
        this.onLogMessage('system', `Calling tool: ${fc.name}`);
        let result: any = { error: 'Function not found' };
        
        if (fc.name === 'checkOrderStatus') {
          const { orderId } = fc.args as any;
          const order = getOrderStatus(orderId);
          if (order) {
            this.onActiveItem(order.id);
            result = order;
          } else {
            result = { error: 'Order not found' };
          }
        } else if (fc.name === 'checkAppointment') {
           const { query } = fc.args as any;
           const appt = getAppointment(query);
           if (appt) {
             this.onActiveItem(appt.id);
             result = appt;
           } else {
             result = { message: 'No matching appointment found.' };
           }
        } else if (fc.name === 'listAvailableOrders') {
            result = getAllOrders().map(o => ({ id: o.id, status: o.status }));
        }

        if (this.sessionPromise) {
            this.sessionPromise.then(session => {
                session.sendToolResponse({
                    functionResponses: [{
                        id: fc.id,
                        name: fc.name,
                        response: { result },
                    }]
                });
            });
        }
      }
    }
  }

  private handleError(e: ErrorEvent) {
    console.error("Gemini Live Error", e);
    this.onStatusChange('error');
    this.onLogMessage('system', 'Error occurred in session.');
  }

  private handleClose(e: CloseEvent) {
    console.log("Gemini Live Closed", e);
    this.onStatusChange('disconnected');
  }
}

export const liveService = new GeminiLiveService();