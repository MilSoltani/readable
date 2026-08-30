import bcrypt from "bcryptjs";
import { eq } from "drizzle-orm";
import { database } from "@/lib/database";
import { usersTable } from "@/lib/database/tables/users.table";
import type { CreateUserPayload, User } from "@/schemas/users.schema";

export const usersRepository = {
  findAllUsers: async (): Promise<User[]> => {
    return database.select().from(usersTable);
  },

  findUserByEmail: async (email: string): Promise<User | null> => {
    const [user] = await database
      .select()
      .from(usersTable)
      .where(eq(usersTable.email, email))
      .limit(1);

    return user;
  },

  findUserById: async (id: string): Promise<User | null> => {
    const [user] = await database
      .select()
      .from(usersTable)
      .where(eq(usersTable.id, id))
      .limit(1);

    return user;
  },

  createUser: async (data: CreateUserPayload): Promise<User> => {
    const existingUser = await usersRepository.findUserByEmail(data.email);
    if (existingUser) throw new Error("User already exists");

    const passwordHash = await bcrypt.hash(data.password, 10);

    const [user] = await database
      .insert(usersTable)
      .values({
        email: data.email,
        name: data.name,
        password: passwordHash,
        isAdmin: data.isAdmin ?? false,
      })
      .returning();

    return user;
  },

  updateUser: async (
    id: string,
    data: Partial<Pick<User, "email" | "name" | "isAdmin">>,
  ): Promise<User | null> => {
    const [user] = await database
      .update(usersTable)
      .set(data)
      .where(eq(usersTable.id, id))
      .returning();

    return user;
  },

  updatePassword: async (
    id: string,
    password: string,
  ): Promise<User | null> => {
    const passwordHash = await bcrypt.hash(password, 10);

    const [user] = await database
      .update(usersTable)
      .set({ password: passwordHash })
      .where(eq(usersTable.id, id))
      .returning();

    return user;
  },

  deleteUser: async (id: string): Promise<User | null> => {
    const [user] = await database
      .delete(usersTable)
      .where(eq(usersTable.id, id))
      .returning();

    return user;
  },

  setResetToken: async (
    email: string,
    token: string,
    expires: Date,
  ): Promise<void> => {
    await database
      .update(usersTable)
      .set({
        resetToken: token,
        resetTokenExpires: expires,
      })
      .where(eq(usersTable.email, email));
  },

  findUserByResetToken: async (token: string): Promise<User | null> => {
    const [user] = await database
      .select()
      .from(usersTable)
      .where(eq(usersTable.resetToken, token))
      .limit(1);

    return user;
  },

  clearResetToken: async (email: string): Promise<void> => {
    await database
      .update(usersTable)
      .set({
        resetToken: null,
        resetTokenExpires: null,
      })
      .where(eq(usersTable.email, email));
  },

  setEmailConfirmToken: async (
    id: string,
    newEmail: string,
    token: string,
    expires: Date,
  ): Promise<void> => {
    await database
      .update(usersTable)
      .set({
        newEmail,
        emailConfirmToken: token,
        emailConfirmTokenExpires: expires,
      })
      .where(eq(usersTable.id, id));
  },

  findUserByEmailConfirmToken: async (token: string): Promise<User | null> => {
    const [user] = await database
      .select()
      .from(usersTable)
      .where(eq(usersTable.emailConfirmToken, token))
      .limit(1);

    return user;
  },

  confirmEmailChange: async (id: string): Promise<void> => {
    await database
      .update(usersTable)
      .set({
        email: usersTable.newEmail,
        newEmail: null,
        emailConfirmToken: null,
        emailConfirmTokenExpires: null,
      })
      .where(eq(usersTable.id, id));
  },

  clearEmailChangeRequest: async (id: string): Promise<void> => {
    await database
      .update(usersTable)
      .set({
        newEmail: null,
        emailConfirmToken: null,
        emailConfirmTokenExpires: null,
      })
      .where(eq(usersTable.id, id));
  },
};
