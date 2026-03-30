import { create } from 'zustand'
import { persist, createJSONStorage } from 'zustand/middleware'
import { v4 as uuidv4 } from 'uuid'

// Notice the (set) => ({ ... }) is inside persist()
const useTransactions = create(
  persist(
    (set) => ({
      Transactions: [],

      // Add new transaction
      AddTransactions: (newTransaction) =>
        set((state) => ({
          Transactions: [
            ...state.Transactions,
            { 
              id: uuidv4(), 
              date: new Date().toLocaleDateString(), 
              time: new Date().toLocaleTimeString(),
              ...newTransaction 
            },
          ],
        })),

      // Delete transaction
      DeleteTransactions: (id) =>
        set((state) => ({
          Transactions: state.Transactions.filter((t) => t.id !== id),
        })),

      // Clear all
      ClearTransactions: () => set({ Transactions: [] }),
    }),
    {
      name: 'transaction-storage',
      storage: createJSONStorage(() => localStorage),
    }
  )
)

export default useTransactions;