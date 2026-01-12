import { makeGreeting } from "./greeting";

const name = process.env.NAME ?? "tRPC";
console.log(makeGreeting(name));
