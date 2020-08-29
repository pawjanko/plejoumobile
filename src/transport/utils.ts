export const execWithTimeout = (
  promise: Promise<Response>,
  ms: number = 1000
): Promise<Response> => {
  return new Promise((resolve, reject) => {
    setTimeout(() => reject(new Error("Server is not responding")), ms); // TODO more descriptive error
    promise.then(resolve, reject);
  });
};
