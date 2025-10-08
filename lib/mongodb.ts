import { MongoClient } from "mongodb";

const uri = process.env.MONGODB_URI!;
const options = {
  tls: true,
  tlsAllowInvalidCertificates: true, // dev only
};

let client;
let clientPromise: Promise<MongoClient>;

if (process.env.NODE_ENV === "development") {
  if (!(global as any)._mongoClientPromise) {
    client = new MongoClient(uri, options);
    (global as any)._mongoClientPromise = client.connect();
  }
  clientPromise = (global as any)._mongoClientPromise;
} else {
  client = new MongoClient(uri); // production
  clientPromise = client.connect();
}

export default clientPromise;
