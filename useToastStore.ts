

import { create } from 'zustand';


interface ToastState {
  message: string;
  timerId: number | null;
  showToast: (newMessage: string) => void;
}


export const useToastStore = create<ToastState>((set, get) => ({
 
  message: '',
  timerId: null,


  showToast: (newMessage: string) => {
    
    const currentTimerId = get().timerId;
    if (currentTimerId) {
      clearTimeout(currentTimerId);
    }

    
    set({ message: newMessage });

   
    const newTimerId = window.setTimeout(() => {
      set({ message: '', timerId: null });
    }, 3000);

    
    set({ timerId: newTimerId });
  },
}));