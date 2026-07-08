/**
 * Submits form data to Web3Forms API.
 * Web3Forms will forward the submission to the email associated with the access key.
 */
// eslint-disable-next-line @typescript-eslint/no-explicit-any
export async function submitToWeb3Forms(data: Record<string, any>, formSubject: string) {
  // Use public access key from environment variables or fallback placeholder
  const accessKey = process.env.NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY;

  if (!accessKey) {
    console.warn("Web3Forms Access Key is missing. Please set NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY in your .env file.");
  }

  const payload = {
    access_key: accessKey || "YOUR_ACCESS_KEY_HERE",
    subject: formSubject,
    from_name: "HappyMinds Website",
    ...data,
  };

  const response = await fetch("https://api.web3forms.com/submit", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Accept: "application/json",
    },
    body: JSON.stringify(payload),
  });

  const result = await response.json();
  if (!response.ok || !result.success) {
    throw new Error(result.message || "Failed to submit form data to Web3Forms.");
  }

  return result;
}
