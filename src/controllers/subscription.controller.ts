import { Request, Response } from "express";

import { prisma } from "../index";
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

export const activateSubscription = async (req: Request, res: Response) => {
  const { orgId } = req.params;

  try {
    const subscription = await prisma.subscription.update({
      where: { organizationId: orgId },
      data: { status: "ACTIVE" },
    });

    res.status(200).json({ message: "Subscription activated", subscription });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Internal server error" });
  }
};

export const changeSubscription = async (req: Request, res: Response) => {
  const { orgId } = req.params;
  const { status } = req.body;

  try {
    const subscription = await prisma.subscription.update({
      where: { organizationId: orgId },
      data: { status },
    });

    res
      .status(200)
      .json({ message: "Subscription status updated", subscription });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Internal server error" });
  }
};
