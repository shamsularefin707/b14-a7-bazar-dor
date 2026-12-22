import Form from "../../../components/Form";
import { requireUser } from "../../../lib/auth";
export default async function Edit() {
  return <Form name={(await requireUser()).name} />;
}
