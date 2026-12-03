import { auth, db } from "./firebaseConfig.js";
import { onAuthStateChanged } from "firebase/auth";
import { doc, getDoc } from "firebase/firestore";


onAuthStateChanged(auth, (user) => {
    if (user) {
        displayCompletedChallenges(user.uid);
    } else {
        console.log("No user is signed in.");
    }
});


async function displayCompletedChallenges(uid) {
    const userRef = doc(db, "users", uid);
    const userSnap = await getDoc(userRef);

    if (!userSnap.exists()) return;

    const checkedIDs = userSnap.data().checked || [];
    const container = document.getElementById("challenges-go-here");
    const challengeTemplate = document.getElementById("challengeCardTemplate");

    container.innerHTML = "";

    // Show a message if they haven't completed any challenges yet
    if (checkedIDs.length === 0) {
        container.innerHTML = "<p>You haven't completed any challenges yet</p>";
        return;
    }

    // 3. Loop through each saved challenge ID and fetch its document
    for (const challengeID of checkedIDs) {
        const challengeRef = doc(db, "challenges", challengeID);
        const docSnap = await getDoc(challengeRef);

        // Make sure the challenge still exists in the database
        if (docSnap.exists()) {
            let newcard = challengeTemplate.content.cloneNode(true);
            const cardElement = newcard.querySelector(".card");
            const challenge = docSnap.data();

            newcard.querySelector(".card-title").textContent = challenge.title;


            newcard.querySelector(".read-more").href = `eachChallenge.html?docID=${docSnap.id}`;

            // Keep check/delete buttons working if included in your template
            // setupCheck(cardElement, docSnap.id);
            // setupDelete(cardElement, docSnap.id);

            container.appendChild(newcard);
        }
    }
}