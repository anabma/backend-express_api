import { Request, Response } from "express";
import { prisma } from "../lib/prisma";

import { updateData } from "../utils/updateHelper";

export const updateSubscription = async (req: Request, res: Response) => {
  const { paymentInfo, seatLimit } = req.body;
  const { orgId } = req.params;

  try {
    const subId = await prisma.subscription.findUnique({
      where: { organizationId: orgId },
      select: {
        id: true,
      },
    });
    
    if (!subId) throw new Error("Couldn't get subscription ID");

    const response = await updateData(
      subId.id,
      { paymentInfo, seatLimit },
      "subscription"
    );

    res.status(200).json({ message: response });
  } catch (error) {
    console.log(error);
    res.status(500).json({ message: "Unknown error" });
  }
};

export const readOneSubscription = async (req: Request, res: Response) => {
  const { orgId } = req.params;

  try {
    const subId = await prisma.subscription.findUnique({
      where: { organizationId: orgId },
      select: {
        id: true,
      },
    });
    if (!subId) throw new Error("Couldn't get subscription ID");
    const response = await prisma.subscription.findUnique({
      where: { id: subId.id },
      include: { organization: true },
    });

    res.status(200).json({ message: response });
  } catch (error) {
    if (error instanceof Error) {
      res.status(404).json({ message: error.message });
    } else {
      res.status(500).json({ message: "An unknown error occurred." });
    }
  }
};

export const readManySubscriptions = async (req: Request, res: Response) => {
  try {
    const response = await prisma.subscription.findMany({
      include: { organization: true },
    });

    res.status(200).json({ message: response });
  } catch (error) {
    if (error instanceof Error) {
      res.status(404).json({ message: error.message });
    } else {
      res.status(500).json({ message: "An unknown error occurred." });
    }
  }
};

export const updateSubscriptionSeatLimit = async (req: Request, res: Response) => {
  const { orgId } = req.params;
  const { seatLimit } = req.body;

  try {
    // Hämta prenumeration för organisationen
    const subscription = await prisma.subscription.findUnique({
      where: { organizationId: orgId },
    });

    if (!subscription) {
      res.status(404).json({ message: "Subscription not found" });
    }

    // Uppdatera seatLimit
    const updatedSubscription = await prisma.subscription.update({
      where: { organizationId: orgId },
      data: { seatLimit },
    });

    // Hämta alla Seats för organisationen
    const allSeats = await prisma.seat.findMany({
      where: { organizationId: orgId },
    });

    const currentSeatCount = allSeats.length;

    if (seatLimit < currentSeatCount) {
      // Ta bort överflödiga säten
      const excessSeats = allSeats.slice(seatLimit);
      await prisma.seat.deleteMany({
        where: { id: { in: excessSeats.map((seat) => seat.id) } },
      });
    } else if (seatLimit > currentSeatCount) {
      // Lägg till nya säten
      const newSeatsCount = seatLimit - currentSeatCount;
      const newSeats = Array.from({ length: newSeatsCount }, () => ({
        organizationId: orgId,
      }));

      await prisma.seat.createMany({
        data: newSeats,
      });
    }

  
    res.status(200).json({
      message: "Seat limit updated and excess seats removed",
      updatedSubscription,
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Internal server error" });
  }
};

export const activateSubscription = async (req: Request, res: Response) => {
  const { orgId } = req.params;

  const { seatLimit } = req.body;

  try {
    // Hämta prenumeration för organisationen
    const subscription = await prisma.subscription.findUnique({
      where: { organizationId: orgId },
    });

    if (!subscription) {
      res.status(404).json({ message: "Subscription not found" });
    }

    // Uppdatera statusen och seatLimit
    const updatedSubscription = await prisma.subscription.update({
      where: { organizationId: orgId },
      data: {
        status: "ACTIVE",
        seatLimit,
      },
    });

    // Skapa det antal Seats som motsvarar seatLimit (tomma userId-fält)
    const seats = Array.from({ length: updatedSubscription.seatLimit }, () => ({
      organizationId: orgId,
    }));

    // Skapa de tomma Seats
    await prisma.seat.createMany({
      data: seats,
    });

    res.status(200).json({
      message: "Subscription activated and seats created",
      updatedSubscription,
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Internal server error" });
  }
};

export const deactivateSubscription = async (req: Request, res: Response) => {
  const { orgId } = req.params;

  try {
    // Hämta prenumeration för organisationen
    const subscription = await prisma.subscription.findUnique({
      where: { organizationId: orgId },
    });

    if (!subscription) {
      res.status(404).json({ message: "Subscription not found" });
    }

    // Ta bort alla säten för organisationen
    await prisma.seat.deleteMany({
      where: { organizationId: orgId },
    });

    // Uppdatera statusen till INACTIVE men behåll seatLimit
    const updatedSubscription = await prisma.subscription.update({
      where: { organizationId: orgId },
      data: {
        status: "INACTIVE",
      },
    });

    res.status(200).json({
      message: "Subscription deactivated and all seats removed",
      updatedSubscription,
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Internal server error" });
  }
};



export const isSubscriptionActive = async (req: Request, res: Response) => {
  const { orgId } = req.params;

  try {
    const subscription = await prisma.subscription.findUnique({
      where: { organizationId: orgId },
      select: { status: true },
    });

    if (!subscription) {
      res.status(404).json({ message: "Subscription not found" });
      return;
    }

    //   if (subscription.status === "ACTIVE") {
    //     res.status(404).json({ message: "Subscription already active." });
    //     return;
    // }

    const isActive = subscription.status === "ACTIVE";
    res.status(200).json({ isActive });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Internal server error" });
  }
};

//TA BORT?

// export const changeSubscription = async (req: Request, res: Response) => {
//   const { orgId } = req.params;
//   const { status } = req.body;

//   try {
//     const subscription = await prisma.subscription.update({
//       where: { organizationId: orgId },
//       data: { status },
//     });

//     res
//       .status(200)
//       .json({ message: "Subscription status updated", subscription });
//   } catch (error) {
//     console.error(error);
//     res.status(500).json({ error: "Internal server error" });
//   }
// };
