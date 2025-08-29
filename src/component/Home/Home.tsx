import { useEffect, useState } from "react";
import httpClient from "../../helper/httpClient";

function Home() {
  //constants
  const initialData: TestName[] = [{ id: 1, name: "Tester" }];
  //state
  let [testData, updateTestData] = useState<TestName[]>(initialData);
  //useEffect
  useEffect(() => {
    httpClient
      .getAsync<
        TestName[]
      >(httpClient.GetForm, undefined, { setAlert: false, setIsLoading: false })
      .then((result) => {
        if (result) {
          updateTestData(result);
        }
      });
  }, []);
  //functions
  const TestTable = () => {
    return (
      <>
        <table>
          <thead>
            <tr>
              <th>Id</th>
              <th>Name</th>
            </tr>
          </thead>
          <tbody>
            {testData && testData.length > 0 ? (
              testData.map((test, id) => {
                return (
                  <tr key={id}>
                    <td>{test.id}</td>
                    <td>{test.name}</td>
                  </tr>
                );
              })
            ) : (
              <tr>
                <td rowSpan={2}>No data</td>
              </tr>
            )}
          </tbody>
        </table>
      </>
    );
  };

  return <>{TestTable()}</>;
}
export default Home;

interface TestName {
  id: number;
  name: string;
}
