// Lets any code play the page-transition logo, or the login / logout animation, on demand.
export const TRANSITION_EVENT = 'yew:transition'
export const AUTH_EVENT = 'yew:auth-transition'

let authActive = false
export const isAuthTransitionActive = () => authActive
export const finishAuthTransition = () => {
  authActive = false
}

export function playTransition() {
  window.dispatchEvent(new Event(TRANSITION_EVENT))
}

// kind: 'login' | 'logout'. Plays the animation and runs `action` while the screen is covered.
// Returns false if one is already running.
export function runAuthTransition(kind, action) {
  if (authActive) return false
  authActive = true
  window.dispatchEvent(new CustomEvent(AUTH_EVENT, { detail: { kind, action } }))
  return true
}
