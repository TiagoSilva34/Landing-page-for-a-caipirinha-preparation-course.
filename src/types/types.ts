export interface Drink {
  readonly name: string
  readonly description: string
  readonly time: string
  readonly image: string
}

export interface Benefit {
  readonly title: string
  readonly description: string
}

export interface Testimonial {
  readonly name: string
  readonly text: string
  readonly rating: number
}

export interface Bonus {
  readonly title: string
  readonly description: string
  readonly originalPrice: string
}

export interface PricingPlan {
  readonly id: string
  readonly name: string
  readonly features: readonly string[]
  readonly price: string
  readonly originalPrice: string
  readonly highlight: boolean
}

export interface FaqItem {
  readonly question: string
  readonly answer: string
}
