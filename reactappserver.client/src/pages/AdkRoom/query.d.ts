interface QueryRequest {
  query: string;
}

interface QueryResponse {
  responseText: string;
  session_id: string;
  total_tokens?: number;
  total_cost_usd?: number;
  usage?: object;
  [key: string]: any;
}
