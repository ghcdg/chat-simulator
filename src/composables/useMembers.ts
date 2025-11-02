import { Member, MemberId } from '@/types/member'
import { Ref, ref } from 'vue'

const defaultMembers: Member[] = [
  {
    id: 0,
    name: 'System',
    color: 'blueGray',
    image: ''
  },
  {
    id: 1,
    name: 'Mouse',
    color: 'gray',
    image: require('@/assets/Mouse.png')
  },
  {
    id: 2,
    name: 'Ox',
    color: 'violet',
    image: require('@/assets/Ox.png')
  },
  {
    id: 3,
    name: 'Tiger',
    color: 'cyan',
    image: require('@/assets/Tiger.png')
  },
  {
    id: 4,
    name: 'Rabbit',
    color: 'emerald',
    image: require('@/assets/Rabbit.png')
  },
  {
    id: 5,
    name: 'Loong',
    color: 'amber',
    image: require('@/assets/Loong.png')
  },
  {
    id: 6,
    name: 'Snake',
    color: 'rose',
    image: require('@/assets/Snake.gif')
  },
  {
    id: 7,
    name: 'Horse',
    color: 'lime',
    image: require('@/assets/Horse.png')
  },
  {
    id: 8,
    name: 'Goat',
    color: 'fuchsia',
    image: require('@/assets/Goat.png')
  },
  {
    id: 9,
    name: 'Monkey',
    color: 'emerald',
    image: require('@/assets/Monkey.png')
  },
  {
    id: 10,
    name: 'Rooster(Twins)',
    color: 'amber',
    image: require('@/assets/Rooster(Twins).png')
  },
  {
    id: 11,
    name: 'Goge',
    color: 'rose',
    image: require('@/assets/Doge.png')
  },
  {
    id: 12,
    name: 'Pigy(Twins)',
    color: 'lime',
    image: require('@/assets/Pigy(Twins).png')
  }
]
const membersRef: Ref<Member[]> = ref(defaultMembers)

const possibleColors = [
  'gray',
  'rose',
  'fuchsia',
  'violet',
  'blue',
  'cyan',
  'emerald',
  'lime',
  'amber'
]

export default function useMembers() {
  let i = defaultMembers.length + 1

  const createMember = (name: string, image?: string) => {
    const firstUnusedColor = possibleColors.find((possibleColor) => !membersRef.value.some((member) => member.color === possibleColor))
    const newMember: Member = {
      name,
      image,
      color: firstUnusedColor || 'gray',
      id: i++
    }
    membersRef.value.push(newMember)
  }

  const updateMember = (newMember: Member) => {
    const memberIndex = membersRef.value.findIndex((member) => member.id === newMember.id)
    if (!memberIndex) {
      return
    }
    membersRef.value[memberIndex] = newMember
  }

  const removeMember = (id: MemberId) => {
    if (!id) {
      return
    }
    const memberIndex = membersRef.value.findIndex((member) => member.id === id)
    membersRef.value.splice(memberIndex, 1)
  }

  const getMember = (id: MemberId): Member | undefined => {
    return membersRef.value.find((member) => member.id === id)
  }

  return {
    membersRef,
    createMember,
    updateMember,
    removeMember,
    getMember,
    possibleColors
  }
}

export type UseMembers = ReturnType<typeof useMembers>;
