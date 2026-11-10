import { create } from "zustand";
import { persist } from 'zustand/middleware';



const useWhBlStore = create(

    persist(
    (set) => ({
      whbl: 0,
      setWhBl: () => set((state) => ({ whbl: state.whbl === 1 ? 0 : 1 })),
    }),
   
  {
    name: 'whbl-store',
  }
  
));

export default useWhBlStore;
