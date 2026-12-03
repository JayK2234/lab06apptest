import { db } from "./firebaseConfig.js";
import { doc, getDoc } from "firebase/firestore";
import { updateDoc, increment } from "firebase/firestore";
import { onAuthReady } from "./authentication.js";
import { collection, addDoc, getDocs, serverTimestamp, query, where, orderBy, limit } from "firebase/firestore";


const params = new URLSearchParams(window.location.search);
const docID = params.get("docID");
const challengeRef = doc(db, "challenges", docID);

const titleInput = document.getElementById("title");
const descInput = document.getElementById("description");
const dueDateInput = document.getElementById("dueDate");

const editBtn = document.getElementById("edit-btn");
const saveBtn = document.getElementById("save-btn");
const cancelBtn = document.getElementById("cancel-btn");
const form = document.getElementById("challenge-form");


function setEditMode(isEditing) {
    titleInput.disabled = !isEditing;
    descInput.disabled = !isEditing;
    dueDateInput.disabled = !isEditing;

    editBtn.style.display = isEditing ? "none" : "inline-block";
    saveBtn.style.display = isEditing ? "inline-block" : "none";
    cancelBtn.style.display = isEditing ? "inline-block" : "none";
}

async function displayChallenge() {
    const docSnap = await getDoc(challengeRef);

    if (docSnap.exists()) {
        const challenge = docSnap.data();

        document.getElementById("challenge-title").textContent = challenge.title;
        titleInput.value = challenge.title || "";
        descInput.value = challenge.description || "";
        dueDateInput.value = challenge.dueDate || "";

        document.getElementById("ownerName").textContent = challenge.ownerName || "";
        document.getElementById("last-updated").textContent =
        challenge.last_updated?.toDate().toLocaleString() || "";
    } else {
        console.log("No such challenge!");
    }
}

editBtn.addEventListener("click", () => {
    setEditMode(true);
});

// Revert changes when "Cancel" is clicked
cancelBtn.addEventListener("click", () => {
    setEditMode(false);
    displayChallenge(); // Reload original values from Firestore
});

// Save updated values to Firestore
form.addEventListener("submit", async (e) => {
    e.preventDefault(); // Prevent page reload

    try {
        await updateDoc(challengeRef, {
        title: titleInput.value,
        description: descInput.value,
        dueDate: dueDateInput.value,
        last_updated: serverTimestamp(),
        });

        setEditMode(false);
        displayChallenge(); // Refresh the page data (including the new Last Updated timestamp)
        alert("Challenge updated successfully!");
    } catch (error) {
        console.error("Error updating challenge:", error);
        alert("Failed to update challenge.");
    }
});




onAuthReady(async function (user) {

    if (!user) {
        location.href = "index.html";
    } else {
        

        displayChallenge();
    }

});