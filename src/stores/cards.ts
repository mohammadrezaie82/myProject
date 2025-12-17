import { defineStore } from 'pinia'

export interface Card {
  id: number
  title: string
  description: string
}

const defaultCards: Card[] = [
  { id: 1, title: 'ماندگاری', description: 'برند در داستان طنز، مثل یک جوک خوب در ذهن می‌ماند.' },
  { id: 2, title: 'غافلگیری مخاطب', description: 'برند خلاقانه وارد داستان می‌شود و لبخند مخاطب را جلب می‌کند.' },
  { id: 3, title: 'تعامل بیشتر', description: 'اشاره مستقیم، بحث‌برانگیز است و تعامل مخاطبان را افزایش می‌دهد.' },
  { id: 4, title: 'ارتباط احساسی', description: 'حضور در موقعیت طنز، حس مثبت و صمیمیت برند را تقویت می‌کند.' }
]

export const useCardsStore = defineStore('cards', {
  state: () => ({
    cards: defaultCards
  }),

  actions: {
    updateOrder(newOrder: Card[]) {
      this.cards = newOrder
    }
  },

  persist: {
    key: 'cards-order',
    storage: localStorage
  }
})
