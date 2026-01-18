'use server'
import { revalidatePath } from 'next/cache'
import { fakeApi } from '@/lib/api'

export async function checkFollow(shouldFollow: boolean) {
    await fakeApi.updateFollowers(shouldFollow);
    revalidatePath('/');
}