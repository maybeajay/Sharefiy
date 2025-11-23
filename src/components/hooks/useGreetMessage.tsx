export default function useGreetMessage() {
  const hours = new Date().getHours();
  if (hours < 12) return "Good Morning!";
  if (hours < 17) return "Good Afternoon!";
  return "Good Evening!";
}
