import { NextResponse } from "next/server";
import { db } from "@/services/firebase";
import {
  collection,
  addDoc,
  getDocs,
  query,
  where,
  serverTimestamp,
  Timestamp,
} from "firebase/firestore";

// GET all tasks (optionally filtered by projectId or userId)
export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const userId = searchParams.get("userId");
    const projectId = searchParams.get("projectId");

    if (!userId) {
      return NextResponse.json(
        { error: "User ID is required" },
        { status: 400 }
      );
    }

    const tasksRef = collection(db, "tasks");
    let q;

    if (projectId) {
      q = query(
        tasksRef,
        where("userId", "==", userId),
        where("projectId", "==", projectId)
      );
    } else {
      q = query(tasksRef, where("userId", "==", userId));
    }

    const querySnapshot = await getDocs(q);

    const tasks = querySnapshot.docs.map((doc) => {
      const data = doc.data();
      return {
        id: doc.id,
        projectId: data.projectId,
        title: data.title,
        status: data.status,
        dueDate: data.dueDate || null,
        userId: data.userId,
        createdAt: data.createdAt
          ? (data.createdAt as Timestamp).toDate().toISOString()
          : new Date().toISOString(),
        updatedAt: data.updatedAt
          ? (data.updatedAt as Timestamp).toDate().toISOString()
          : new Date().toISOString(),
      };
    });

    return NextResponse.json({ tasks }, { status: 200 });
  } catch (error) {
    console.error("Error fetching tasks:", error);
    return NextResponse.json(
      { error: "Failed to fetch tasks" },
      { status: 500 }
    );
  }
}

// POST create new task
export async function POST(request: Request) {
  try {
    const { projectId, title, status, dueDate, userId } = await request.json();

    if (!projectId || !title || !userId) {
      return NextResponse.json(
        { error: "ProjectId, title, and userId are required" },
        { status: 400 }
      );
    }

    const tasksRef = collection(db, "tasks");
    const docRef = await addDoc(tasksRef, {
      projectId,
      title,
      status: status || "Todo",
      dueDate: dueDate || null,
      userId,
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    });

    const task = {
      id: docRef.id,
      projectId,
      title,
      status: status || "Todo",
      dueDate: dueDate || null,
      userId,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };

    return NextResponse.json(
      { message: "Task created successfully", task },
      { status: 201 }
    );
  } catch (error) {
    console.error("Error creating task:", error);
    return NextResponse.json(
      { error: "Failed to create task" },
      { status: 500 }
    );
  }
}

