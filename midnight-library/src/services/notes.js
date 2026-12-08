import {
  addDoc,
  collection,
  deleteDoc,
  doc,
  onSnapshot,
  query,
  serverTimestamp,
  updateDoc,
  where,
} from 'firebase/firestore'
import { db } from '../firebase/config'

// The only Firestore collection used by this app.
const NOTES = 'notes'

function millis(note) {
  // createdAt is null for a moment while serverTimestamp() is pending locally.
  return note.createdAt?.toMillis ? note.createdAt.toMillis() : Date.now()
}

// Live list of ONLY the signed-in user's notes (newest first).
// Sorting is done on the client so no composite Firestore index is required.
export function subscribeToNotes(uid, onData, onError) {
  const q = query(collection(db, NOTES), where('userId', '==', uid))
  return onSnapshot(
    q,
    (snapshot) => {
      const items = snapshot.docs.map((d) => ({ id: d.id, ...d.data() }))
      items.sort((a, b) => millis(b) - millis(a))
      onData(items)
    },
    onError
  )
}

export function createNote(uid, { title, content }) {
  return addDoc(collection(db, NOTES), {
    title: title.trim(),
    content: content.trim(),
    userId: uid,
    createdAt: serverTimestamp(),
  })
}

export function updateNote(id, { title, content }) {
  return updateDoc(doc(db, NOTES, id), {
    title: title.trim(),
    content: content.trim(),
  })
}

export function deleteNote(id) {
  return deleteDoc(doc(db, NOTES, id))
}
