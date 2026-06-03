'use server'

import prisma from '@/lib/prisma'
import { revalidatePath } from 'next/cache'

export async function updateAspirasiStatus(id_aspirasi: number, status: string, teknisi?: string) {
  try {
    await prisma.aspirasi.update({
      where: { id_aspirasi },
      data: { 
        status,
        ...(teknisi !== undefined && { teknisi })
      }
    })
    revalidatePath('/admin/dashboard')
    revalidatePath('/siswa/dashboard')
    return { success: true }
  } catch (e) {
    return { error: 'Gagal mengupdate status' }
  }
}
