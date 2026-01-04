"use server";

import { currentUser } from "@clerk/nextjs/server";
import { StreamClient } from "@stream-io/node-sdk";

const apiKey = process.env.NEXT_PUBLIC_STREAM_API_KEY;
const apiSecret = process.env.STREAM_SECRET_KEY;

export const tokenProvider = async () => {
    const user = await currentUser();

    if(!user) throw new Error('User not authenticated');
    if(!apiKey) throw new Error('NO API key');
    if(!apiSecret) throw new Error('No API secret');

    const client = new StreamClient(apiKey, apiSecret);

    // const exp = Math.round(new Date().getTime() / 1000) + 60 * 60; // 1 hour expiration

    // const issued = Math.floor(Date.now() / 1000) - 60;

    // const token = client.createToken(user.id, exp, issued)

    await client.upsertUsers([
    {
      id: user.id,
      name: user.fullName ?? user.username ?? "User",
      image: user.imageUrl,
    },
  ]);

  // 2️⃣ Generate token (valid for 1 hour)
  const token = client.generateUserToken({
    user_id: user.id,
    validity_in_seconds: 60 * 60,
  });
    
    return token;


}