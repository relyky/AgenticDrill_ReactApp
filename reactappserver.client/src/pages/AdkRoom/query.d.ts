interface QueryRequest {
  query: string;
}

interface QueryResponse {
  responseText: string;
  session_id: string;
  usage?: object;
  total_cost_usd?: number;
  error?: string;
  [key: string]: any;
}
