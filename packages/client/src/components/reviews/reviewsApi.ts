import axios from "axios"


export type Review = {
    id: number
    author: string
    rating: number
    comment: string
    createdAt: number
    expireAt: string
}

export type getReviwResponse = {
    summary: string
    reviews: Review[]
}

export type Props = {
    productId: number
}

export type GetSummaryResponse = {
    summary: string
}


export const ReviewsApi = {

    async summeriseReviews (productId: number){
        const { data } = await axios.post<GetSummaryResponse>(`api/product/${productId}/summerise`)

        return data
    },

    async fetchReviews (productId: number){
        const {data} = await axios.get<getReviwResponse>(`api/product/${productId}/review`);
      
      return data
    }
}