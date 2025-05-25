import { Request, Response } from "express";
import { prisma } from "../lib/prisma";
import { updateData } from "../utils/updateHelper";
import { removeUserFromProjects } from "../utils/projectUtils";

// Functions:
// GET ALL
// GET BY ORGANIZATION ID
// UPDATE
// UPDATE SEAT LIMIT
// ACTIVATE
// DEACTIVATE

export class SubscriptionController {
  // *
  // * GET ALL
  // *
  async getAll(req: Request, res: Response) {
    try {
      const subscriptions = await prisma.subscription.findMany({
        include: { organization: true },
      });

      res.status(200).json({ 
        data: subscriptions,
        meta: { total: subscriptions.length }
      });
    } catch (error) {
      console.error(error);
      res.status(500).json({ error: "Failed to retrieve subscriptions" });
    }
  }

  // *
  // * GET BY ORGANIZATION ID
  // *
  async getByOrganizationId(req: Request, res: Response) {
    const { orgId } = req.params;

    try {
      const subscription = await prisma.subscription.findUnique({
        where: { organizationId: orgId },
        include: { organization: true },
      });

      if (!subscription) {
        res.status(404).json({ error: "Subscription not found" });
        return;
      }

      res.status(200).json({ data: subscription });
    } catch (error) {
      console.error(error);
      res.status(500).json({ error: "Failed to retrieve organization subscription" });
    }
  }

  // *
  // * UPDATE
  // *
  async update(req: Request, res: Response) {
    const { paymentInfo, seatLimit, pricePlan } = req.body;
    const { orgId } = req.params;

    try {
      const subscription = await prisma.subscription.findUnique({
        where: { organizationId: orgId },
        select: { id: true },
      });
      
      if (!subscription) {
        res.status(404).json({ error: "Subscription not found" });
        return;
      }
      
      const updatePayload = {
        ...(paymentInfo !== undefined && { paymentInfo }),
        ...(seatLimit !== undefined && { seatLimit }),
        ...(pricePlan !== undefined && { pricePlan }),
      };

      if (Object.keys(updatePayload).length === 0) {
        res.status(400).json({ error: "No fields provided for update" });
        return;
      }

      const updatedSubscription = await updateData(
        subscription.id,
        updatePayload,
        "subscription"
      );

      res.status(200).json({ data: updatedSubscription });
    } catch (error) {
      console.error(error);
      res.status(500).json({ error: "Failed to update subscription" });
    }
  }

  // *
  // * UPDATE SEAT LIMIT
  // *
  async updateSeatLimit(req: Request, res: Response) {
    const { orgId } = req.params;
    const { seatLimit } = req.body;

    try {
      // Find the subscription for the organization
      const subscription = await prisma.subscription.findUnique({
        where: { organizationId: orgId },
      });

      if (!subscription) {
        res.status(404).json({ error: "Subscription not found" });
        return;
      }

      // Update the seat limit
      await prisma.subscription.update({
        where: { organizationId: orgId },
        data: { seatLimit },
      });

      // Get all seats for the organization
      const allSeats = await prisma.seat.findMany({
        where: { organizationId: orgId },
      });

      const currentSeatCount = allSeats.length;

      // Handle seat count changes
      if (seatLimit < currentSeatCount) {
        // Remove excess seats
        const excessSeats = allSeats.slice(seatLimit);
        const seatIdsToDelete = excessSeats.map((seat) => seat.id);

        const seatsToDelete = await prisma.seat.findMany({
          where: { id: { in: seatIdsToDelete }}, include: {user:true} ,
        });
        
        await prisma.seat.deleteMany({
          where: { id: { in: seatIdsToDelete } },
        });

        seatsToDelete.map((seat) => {
          if (seat.user && seat.user.learnifierId) {
            const learnifierId = seat.user.learnifierId;
            try {
              removeUserFromProjects(learnifierId);
            } catch (error) {
              console.error(error);
              res.status(500).json({ error: "Internal server error" });
            }
          }
        });
      } else if (seatLimit > currentSeatCount) {
        // Add new seats
        const newSeatsCount = seatLimit - currentSeatCount;
        const newSeats = Array.from({ length: newSeatsCount }, () => ({
          organizationId: orgId,
        }));

        await prisma.seat.createMany({
          data: newSeats,
        });
      }
      const newData = await prisma.subscription.findUnique({
        where: { organizationId: orgId },
      });

      res.status(200).json({
        data: newData,
        message: "Seat limit updated successfully"
      });
    } catch (error) {
      console.error(error);
      res.status(500).json({ error: "Failed to update seat limit" });
    }
  }

  // *
  // * ACTIVATE
  // *
  async activate(req: Request, res: Response) {
    const { orgId } = req.params;
    const { seatLimit } = req.body;

    try {
      // Find the subscription for the organization
      const subscription = await prisma.subscription.findUnique({
        where: { organizationId: orgId },
      });

      if (!subscription) {
        res.status(404).json({ error: "Subscription not found" });
        return;
      }

      // Update status and seat limit
      const updatedSubscription = await prisma.subscription.update({
        where: { organizationId: orgId },
        data: {
          status: "ACTIVE",
          seatLimit,
        },
      });

      // Create seats based on seat limit
      const seats = Array.from({ length: updatedSubscription.seatLimit }, () => ({
        organizationId: orgId,
      }));

      await prisma.seat.createMany({
        data: seats,
      });

      res.status(200).json({
        data: updatedSubscription,
        message: "Subscription activated and seats created"
      });
    } catch (error) {
      console.error(error);
      res.status(500).json({ error: "Failed to activate subscription" });
    }
  }

  // *
  // * DEACTIVATE
  // *
  async deactivate(req: Request, res: Response) {
    const { orgId } = req.params;

    try {
      // Find the subscription for the organization
      const subscription = await prisma.subscription.findUnique({
        where: { organizationId: orgId },
      });

      if (!subscription) {
        res.status(404).json({ error: "Subscription not found" });
        return;
      }

      // Delete all seats for the organization
      await prisma.seat.deleteMany({
        where: { organizationId: orgId },
      });

      // Update status to INACTIVE
      const updatedSubscription = await prisma.subscription.update({
        where: { organizationId: orgId },
        data: {
          status: "INACTIVE",
        },
      });

      res.status(200).json({
        data: updatedSubscription,
        message: "Subscription deactivated and all seats removed"
      });
    } catch (error) {
      console.error(error);
      res.status(500).json({ error: "Failed to deactivate subscription" });
    }
  }
}

export const subscriptionController = new SubscriptionController();
