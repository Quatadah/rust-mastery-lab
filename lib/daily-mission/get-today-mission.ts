import { prisma } from "@/lib/prisma";
import { differenceInDays } from "date-fns";

export async function getTodayMission(userId: string) {
  const user = await prisma.user.findUniqueOrThrow({ where: { id: userId } });
  const dayIndex = Math.min(
    30,
    Math.max(1, differenceInDays(new Date(), user.createdAt) + 1)
  );

  const mission = await prisma.dailyMission.findUnique({
    where: { dayNumber: dayIndex },
    include: {
      userMissions: { where: { userId }, take: 1 },
    },
  });

  if (!mission) {
    return prisma.dailyMission.findFirst({
      where: { dayNumber: 1 },
      include: { userMissions: { where: { userId }, take: 1 } },
    });
  }

  return mission;
}
