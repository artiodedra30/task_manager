import { NextResponse } from "next/server";
import { auth } from "@/services/firebase";
import { signInWithEmailAndPassword } from "firebase/auth";

export async function POST(request) {
  try {
    const { email, password } = await request.json();

    if (!email || !password) {
      return NextResponse.json(
        { error: "Email and password are required" },
        { status: 400 }
      );
    }

    const userCredential = await signInWithEmailAndPassword(
      auth,
      email,
      password
    );

    const user = userCredential.user;

    const idToken = await user.getIdToken();

    return NextResponse.json(
      {
        success: true,
        message: "Login successful",
        user: {
          uid: user.uid,
          email: user.email,
          idToken: idToken,
        },
      },
      { status: 200 }
    );
  } catch (error) {
    console.error("Login error:", error);

    let errorMessage = "Login failed";
    if (error.code === "auth/user-not-found") {
      errorMessage = "User not found";
    } else if (error.code === "auth/wrong-password") {
      errorMessage = "Incorrect password";
    } else if (error.code === "auth/invalid-email") {
      errorMessage = "Invalid email address";
    } else if (error.code === "auth/user-disabled") {
      errorMessage = "This account has been disabled";
    } else if (error.code === "auth/invalid-credential") {
      errorMessage = "Invalid email or password";
    }

    return NextResponse.json(
      { error: errorMessage, code: error.code },
      { status: 401 }
    );
  }
}

