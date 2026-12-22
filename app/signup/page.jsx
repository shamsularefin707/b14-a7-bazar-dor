import Form from "../../components/Form";
import { auth } from "../../lib/auth";
export default function Page() {
  return (
    <Form
      signup={"signup" === "signup"}
      providers={Object.keys(auth().options.socialProviders)}
    />
  );
}
