import express from "express";
import path from "path";
import fs from "fs/promises";
import { createServer as createViteServer } from "vite";

interface Lead {
  id: string;
  studentName: string;
  parentName: string;
  mobileNumber: string;
  email: string;
  gradeClass: string;
  courseInterested: string;
  status: "New Lead" | "Contacted" | "Interested" | "Admission Completed";
  dateAdded: string;
  notes?: string;
}

const DB_FILE = path.join(process.cwd(), "leads-db.json");

// Local variable to store in-memory back up
let leads: Lead[] = [];

// Helper to load leads from file
async function loadLeads() {
  try {
    const data = await fs.readFile(DB_FILE, "utf-8");
    leads = JSON.parse(data);
    console.log(`Successfully restored ${leads.length} leads from persistent storage.`);
  } catch (error) {
    console.log("No existing persistent database found or error reading it. Initializing empty local database state.");
    leads = [
      {
        id: "1",
        studentName: "Aditya Sharma",
        parentName: "Rajesh Sharma",
        mobileNumber: "+91 98765 43210",
        email: "aditya.sharma@gmail.com",
        gradeClass: "Class XII",
        courseInterested: "Science (Medical)",
        status: "Admission Completed",
        dateAdded: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000).toISOString(), // 5 days ago
        notes: "Fee deposited successfully. Batch allocated: Morning Batch A1."
      },
      {
        id: "2",
        studentName: "Priya Kumari",
        parentName: "Sanjay Kumar Prasad",
        mobileNumber: "+91 85074 12345",
        email: "priya.k@gmail.com",
        gradeClass: "Class XI",
        courseInterested: "UPSC Foundation",
        status: "Interested",
        dateAdded: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000).toISOString(), // 3 days ago
        notes: "Highly interested. Attended free demo class. Needs counseling call on Monday."
      },
      {
        id: "3",
        studentName: "Rohan Modak",
        parentName: "Anil Modak",
        mobileNumber: "+91 70042 98765",
        email: "rohan.modak9@gmail.com",
        gradeClass: "Class XII",
        courseInterested: "BPSC Prep",
        status: "Contacted",
        dateAdded: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000).toISOString(), // 1 day ago
        notes: "Shared fee structure over WhatsApp. Will discuss with father and revert."
      },
      {
        id: "4",
        studentName: "Sneha Dhanbad",
        parentName: "Dr. K.P. Singh",
        mobileNumber: "+91 91234 56789",
        email: "sneha.singh@yahoo.com",
        gradeClass: "Class X",
        courseInterested: "Class I to X (All Subjects)",
        status: "New Lead",
        dateAdded: new Date().toISOString(),
        notes: "Enquired online via Admissions Form. Interested in physical classroom batch."
      }
    ];
    await saveLeads();
  }
}

// Helper to write leads to file
async function saveLeads() {
  try {
    await fs.writeFile(DB_FILE, JSON.stringify(leads, null, 2), "utf-8");
  } catch (error) {
    console.error("Failed to commit database state to file. Keeping state in-memory.", error);
  }
}

async function startServer() {
  const app = express();
  const PORT = 3000;

  // Body Parsing Middlewares
  app.use(express.json());
  app.use(express.urlencoded({ extended: true }));

  // Load leads database early
  await loadLeads();

  // API - Get Lead List
  app.get("/api/leads", (req, res) => {
    res.json({ success: true, leads });
  });

  // API - Create Lead List
  app.post("/api/leads", async (req, res) => {
    try {
      const { studentName, parentName, mobileNumber, email, gradeClass, courseInterested, notes } = req.body;
      
      if (!studentName || !mobileNumber) {
        return res.status(400).json({ success: false, message: "Student Name and Mobile Number are required fields." });
      }

      const newLead: Lead = {
        id: Math.random().toString(36).substring(2, 11),
        studentName,
        parentName: parentName || "Not Provided",
        mobileNumber,
        email: email || "Not Provided",
        gradeClass: gradeClass || "Not Provided",
        courseInterested: courseInterested || "General Enquiry",
        status: "New Lead",
        dateAdded: new Date().toISOString(),
        notes: notes || ""
      };

      leads.unshift(newLead);
      await saveLeads();

      res.status(201).json({ success: true, message: "Enquiry submitted successfully!", leadId: newLead.id });
    } catch (error) {
      console.error("Error creating student lead:", error);
      res.status(500).json({ success: false, message: "An unexpected backend error occurred." });
    }
  });

  // API - Update Lead Status & Details
  app.put("/api/leads/:id", async (req, res) => {
    try {
      const { id } = req.params;
      const { status, notes, studentName, parentName, mobileNumber, email, gradeClass, courseInterested } = req.body;
      
      const leadIndex = leads.findIndex(l => l.id === id);
      if (leadIndex === -1) {
        return res.status(404).json({ success: false, message: "Requested lead not found." });
      }

      const currentLead = leads[leadIndex];

      // Update lead fields selectively
      leads[leadIndex] = {
        ...currentLead,
        ...(status !== undefined && { status }),
        ...(notes !== undefined && { notes }),
        ...(studentName !== undefined && { studentName }),
        ...(parentName !== undefined && { parentName }),
        ...(mobileNumber !== undefined && { mobileNumber }),
        ...(email !== undefined && { email }),
        ...(gradeClass !== undefined && { gradeClass }),
        ...(courseInterested !== undefined && { courseInterested }),
      };

      await saveLeads();
      res.json({ success: true, message: "Lead updated successfully", lead: leads[leadIndex] });
    } catch (error) {
      console.error("Error updating lead:", error);
      res.status(500).json({ success: false, message: "An internal server error occurred." });
    }
  });

  // API - Delete Lead
  app.delete("/api/leads/:id", async (req, res) => {
    try {
      const { id } = req.params;
      const leadIndex = leads.findIndex(l => l.id === id);
      if (leadIndex === -1) {
        return res.status(404).json({ success: false, message: "Requested lead not found." });
      }

      leads.splice(leadIndex, 1);
      await saveLeads();
      res.json({ success: true, message: "Lead permanently deleted." });
    } catch (error) {
      console.error("Error deleting lead:", error);
      res.status(500).json({ success: false, message: "An internal server error occurred." });
    }
  });

  // Integrate Vite dynamically for Development, serve statically for Production
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  // Bind to 0.0.0.0 and port 3000
  app.listen(PORT, "0.0.0.0", () => {
    console.log(`[THE CAREER CAMPUS Server] running dynamically on http://localhost:${PORT}`);
  });
}

startServer();
