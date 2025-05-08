// import 'zod-openapi/extend';
// import { createSchema } from 'zod-openapi';
// import { z } from "zod";
// import {
//   type InvitationCode,
//   type Organization,
//   type IUser,
//   type OrgCourse,
//   type Seat,
//   type OrgProfile,
//   type Subscription,
// } from "./models";

// export const roleSchema = z.union([
//   z.literal("USER"),
//   z.literal("ADMIN"),
//   z.literal("SUPERADMIN"),
// ]);

// export const courseSchema = z.object({
//   id: z.string(),
//   name: z.string(),
//   description: z.string(),
//   learnifierId: z.string(),
//   format: z
//     .union([
//       z.literal("THREE"),
//       z.literal("FIVE"),
//       z.literal("SEVEN"),
//       z.literal("NINE"),
//       z.literal("ELEVEN"),
//     ])
//     .optional(),
// });

// export const invitationCodeSchema: z.ZodSchema<InvitationCode> = z.lazy(() =>
//   z.object({
//     id: z.string(),
//     email: z.string(),
//     code: z.string(),
//     organizationId: z.string(),
//     organization: organizationSchema,
//     userRole: roleSchema,
//   }),
// );

// export const organizationSchema: z.ZodSchema<Organization> = z.lazy(() =>
//   z.object({
//     id: z.string(),
//     name: z.string(),
//     ownerId: z.string(),
//     owner: userSchema,
//     users: z.array(userSchema),
//     courses: z.array(orgCourseSchema),
//     seats: z.array(seatSchema),
//     profile: orgProfileSchema.optional(),
//     subscription: subscriptionSchema.optional(),
//     InvitationCode: z.array(invitationCodeSchema),
//   }),
// );

// export const userSchema: z.ZodSchema<User> = z.lazy(() =>
//   z.object({
//     id: z.string(),
//     firstName: z.string(),
//     lastName: z.string(),
//     email: z.string(),
//     password: z.string(),
//     role: roleSchema,
//     organizationId: z.string().optional(),
//     organization: organizationSchema.optional(),
//     orgCourseId: z.string().optional(),
//     orgCourse: orgCourseSchema.optional(),
//     Seat: z.array(seatSchema),
//     ownedOrganizations: z.array(organizationSchema),
//   }),
// );

// export const orgCourseSchema: z.ZodSchema<OrgCourse> = z.lazy(() =>
//   z.object({
//     id: z.string(),
//     introText: z.string(),
//     courseId: z.string(),
//     course: courseSchema,
//     assignedUsers: z.array(userSchema),
//     organizationId: z.string().optional(),
//     Organization: organizationSchema.optional(),
//   }),
// );

// export const seatSchema: z.ZodSchema<Seat> = z.lazy(() =>
//   z.object({
//     id: z.string(),
//     userId: z.string(),
//     user: userSchema,
//     organizationId: z.string().optional(),
//     Organization: organizationSchema.optional(),
//   }),
// );

// export const orgProfileSchema: z.ZodSchema<OrgProfile> = z.lazy(() =>
//   z.object({
//     id: z.string(),
//     logo: z.string(),
//     colors: z.string(),
//     introText: z.string(),
//     organizationId: z.string(),
//     organization: organizationSchema,
//   }),
// );

// export const subscriptionSchema: z.ZodSchema<Subscription> = z.lazy(() =>
//   z.object({
//     id: z.string(),
//     paymentInfo: z.string(),
//     seatLimit: z.number(),
//     organizationId: z.string(),
//     organization: organizationSchema,
//   }),
// );

