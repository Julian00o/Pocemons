import axios from 'axios'

export const ApiClient = axios.create({
  baseURL: "https://pokeapi.co/api/v2"
})
