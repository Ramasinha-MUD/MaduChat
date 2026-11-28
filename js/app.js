// API Key Model and URL
const MODEL = "gemini-2.5-flash";
const API_BASE_URL = `https://generativelanguage.googleapis.com/v1beta/models/${MODEL}:generateContent`;

// Elements from index.html
const form = document.getElementById("chat-form");
const input = document.getElementById("message-input");
const sendBtn = document.getElementById("send-btn");
const messages = document.getElementById("messages");

// The conversation so far, so the bot remembers earlier messages
const history = [];
