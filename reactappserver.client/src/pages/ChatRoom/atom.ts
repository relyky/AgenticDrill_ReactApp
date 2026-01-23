import { atom } from "jotai"
import type { IChatInfo } from './useFormHand'

interface ChatRoom_BizState {
  mode: 'Chatting' | 'Create' | 'Settings'
  chatList: IChatInfo[] // ILiveAuctionItem[]
  selectedChat: object | null // ILiveAuctionItem | null
  currentStatus: object | null //  ILiveAuctionStatus | null
}

const initialState: ChatRoom_BizState = {
  mode: 'Create',
  chatList: [],
  selectedChat: null,
  currentStatus: null,
}

export const chatRoomAtom = atom(initialState)
chatRoomAtom.debugLabel = 'chatRoomAtom'

interface ChatRoom_Settings {
  baseUrl: string
}

const initialSettings: ChatRoom_Settings = {
  baseUrl: 'http://127.0.0.1:8000',
}

export const chatRoomSettingsAtom = atom(initialSettings)
chatRoomSettingsAtom.debugLabel = 'chatRoomSettingsAtom'
