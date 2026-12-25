import {QueryClient} from "@tanstack/query-core";

const queryClient = new QueryClient ({
    defaultOptions: {
        queries:{
            staleTime: 1000*60*2,
            retry:2,
        }
    }
}) 

console.log(queryClient.getQueryCache());
