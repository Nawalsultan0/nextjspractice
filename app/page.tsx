 //import Card from "@/app/components/Card";
 import { someAction } from "@/app/actions/abc"; 


export default function Home() {
  return (
    <div>
      <h1>Hello, Next.js!</h1>
      <button onClick={someAction}>Click</button>
      
    </div>
  );
}
  