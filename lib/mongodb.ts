import { MongoClient } from "mongodb";

const uri = process.env.MONGODB_URI!;
const options = {
  tls: true,
  tlsAllowInvalidCertificates: true, // dev only
};

let client: MongoClient;
let clientPromise: Promise<MongoClient>;

if (process.env.NODE_ENV === "development") {
  if (!(global as typeof globalThis & { _mongoClientPromise?: Promise<MongoClient> })._mongoClientPromise) {
    client = new MongoClient(uri, options);
    (global as typeof globalThis & { _mongoClientPromise?: Promise<MongoClient> })._mongoClientPromise = client.connect();
  }
  clientPromise = (global as typeof globalThis & { _mongoClientPromise?: Promise<MongoClient> })._mongoClientPromise!;
} else {
  client = new MongoClient(uri); // production
  clientPromise = client.connect();
}

export default clientPromise;
