🎯 Vision Agent – AI Interview Simulator

An AI-powered real-time interview system that conducts document-based technical interviews using Vision Agents, Stream Video SDK, and OpenAI.
The agent reads the uploaded resume, generates relevant questions, asks them in a live video call, and ends the session automatically.

🚀 Features

📄 Resume upload (PDF)

🧠 AI-generated interview questions from resume content

🎥 Live video interview using Stream Video

🗣️ Real-time AI question delivery

⏱️ Automated interview flow and call termination

🔐 Secure API key handling using .env

🧩 Modular backend architecture

🏗️ System Architecture
Frontend

HTML / JavaScript

Stream Video SDK

Handles:

Join call

Upload resume

Display AI questions

End interview

Backend

Python 3.12.7

FastAPI

Vision Agent orchestration logic

OpenAI for question generation

PyPDF2 for resume parsing

⚙️ Methodology
1️⃣ Resume Processing

User uploads PDF resume

Backend extracts text using PyPDF2

Text is cleaned and structured

2️⃣ Question Generation

Resume text sent to OpenAI GPT

Prompt engineered to generate:

Technical questions

Project-based questions

HR questions

Questions stored in memory for the session

3️⃣ Vision Agent Orchestration

The Vision Agent controls the interview flow:

Waits for user to join Stream call

Requests resume upload

Generates questions from resume

Asks questions sequentially

Maintains timing and state

Ends the call automatically

This simulates a real interviewer behavior model.

4️⃣ Real-Time Interaction

Stream Video provides the live call environment

Frontend fetches questions from backend API

Questions displayed during the call

📂 Project Structure
Vision-agent/
│── backend/
│   ├── main.py
│   ├── question_generator.py
│   ├── resume_parser.py
│   ├── agent_controller.py
│   └── .env (not committed)
│
│── frontend/
│   ├── index.html
│   ├── app.js
│   └── streamConfig.js
│
│── requirements.txt
│── README.md

🎮 Usage Flow

User joins interview call

Uploads resume

AI generates questions

Questions appear during video call

AI completes interview and ends call

📊 Use Cases

AI mock interviews

Resume-based evaluation

Hiring automation

Technical screening

Hackathon AI demos

🧩 Tech Stack

Python 3.12.7

FastAPI

OpenAI GPT

Vision Agents framework

Stream Video SDK

PyPDF2

HTML / JavaScript

