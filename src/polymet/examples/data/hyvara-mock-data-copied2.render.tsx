import {
  currentUser,
  myAccounts,
  matches,
  presalesRequests,
  dealRegistrations,
  productsList,
  industriesList,
  regionsList,
  collaborationStylesList,
} from "@/polymet/data/hyvara-mock-data-copied2";

export default function HyvaraMockDataRender() {
  return (
    <div className="p-8 space-y-8 bg-background text-foreground">
      <div>
        <h2 className="text-2xl font-bold mb-4">Current User</h2>
        <pre className="bg-muted p-4 rounded-lg overflow-auto">
          {JSON.stringify(currentUser, null, 2)}
        </pre>
      </div>

      <div>
        <h2 className="text-2xl font-bold mb-4">
          My Accounts ({myAccounts.length})
        </h2>
        <pre className="bg-muted p-4 rounded-lg overflow-auto">
          {JSON.stringify(myAccounts, null, 2)}
        </pre>
      </div>

      <div>
        <h2 className="text-2xl font-bold mb-4">Matches ({matches.length})</h2>
        <pre className="bg-muted p-4 rounded-lg overflow-auto">
          {JSON.stringify(matches, null, 2)}
        </pre>
      </div>

      <div>
        <h2 className="text-2xl font-bold mb-4">
          Presales Requests ({presalesRequests.length})
        </h2>
        <pre className="bg-muted p-4 rounded-lg overflow-auto">
          {JSON.stringify(presalesRequests, null, 2)}
        </pre>
      </div>

      <div>
        <h2 className="text-2xl font-bold mb-4">Configuration Lists</h2>
        <div className="grid grid-cols-2 gap-4">
          <div>
            <h3 className="font-semibold mb-2">Products</h3>
            <pre className="bg-muted p-4 rounded-lg text-sm">
              {JSON.stringify(productsList, null, 2)}
            </pre>
          </div>
          <div>
            <h3 className="font-semibold mb-2">Industries</h3>
            <pre className="bg-muted p-4 rounded-lg text-sm">
              {JSON.stringify(industriesList, null, 2)}
            </pre>
          </div>
        </div>
      </div>
    </div>
  );
}
