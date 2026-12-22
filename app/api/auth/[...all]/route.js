import { auth } from "../../../../lib/auth";
export const GET = (request) => auth().handler(request);
export const POST = GET;
