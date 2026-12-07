
import { useState } from "react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Play, RefreshCw, Trophy } from "lucide-react";
import { toast } from "sonner";
import { kruskalAlgorithm, type Edge } from "@/utils/kruskal";
import { primAlgorithm } from "@/utils/prim";

interface BenchmarkResult {
  algorithm: string;
  executionTime: number;
  steps: number;
  edges: number;
  totalWeight: number;
}

interface BenchmarkDataset {
  name: string;
  nodes: string[];
  edges: Edge[];
}

const datasets: BenchmarkDataset[] = [
  {
    name: "Small Graph",
    nodes: ["A", "B", "C", "D", "E"],
    edges: [
      { from: "A", to: "B", weight: 5, traffic: "low", isBlocked: false },
      { from: "A", to: "D", weight: 8, traffic: "medium", isBlocked: false },
      { from: "B", to: "C", weight: 6, traffic: "high", isBlocked: false },
      { from: "B", to: "E", weight: 7, traffic: "low", isBlocked: false },
      { from: "C", to: "E", weight: 4, traffic: "low", isBlocked: false },
      { from: "D", to: "E", weight: 9, traffic: "medium", isBlocked: false },
      { from: "B", to: "D", weight: 3, traffic: "medium", isBlocked: false },
    ],
  },
  {
    name: "Medium Graph",
    nodes: ["A", "B", "C", "D", "E", "F", "G", "H"],
    edges: [
      { from: "A", to: "B", weight: 4, traffic: "low", isBlocked: false },
      { from: "A", to: "C", weight: 8, traffic: "medium", isBlocked: false },
      { from: "B", to: "C", weight: 3, traffic: "low", isBlocked: false },
      { from: "B", to: "D", weight: 6, traffic: "high", isBlocked: false },
      { from: "C", to: "D", weight: 5, traffic: "medium", isBlocked: false },
      { from: "C", to: "E", weight: 7, traffic: "low", isBlocked: false },
      { from: "D", to: "E", weight: 2, traffic: "low", isBlocked: false },
      { from: "D", to: "F", weight: 9, traffic: "medium", isBlocked: false },
      { from: "E", to: "F", weight: 4, traffic: "low", isBlocked: false },
      { from: "E", to: "G", weight: 6, traffic: "high", isBlocked: false },
      { from: "F", to: "G", weight: 3, traffic: "medium", isBlocked: false },
      { from: "F", to: "H", weight: 8, traffic: "low", isBlocked: false },
      { from: "G", to: "H", weight: 5, traffic: "low", isBlocked: false },
      { from: "A", to: "H", weight: 12, traffic: "medium", isBlocked: false },
    ],
  },
];

const PerformanceBenchmark = () => {
  const [results, setResults] = useState<BenchmarkResult[]>([]);
  const [hasRun, setHasRun] = useState(false);

  const runBenchmark = () => {
    try {
      const benchmarkResults: BenchmarkResult[] = [];

      datasets.forEach((dataset) => {
        const algorithms = [
          {
            name: "Kruskal",
            run: () => kruskalAlgorithm(dataset.edges, dataset.nodes),
          },
          {
            name: "Prim",
            run: () =>
              primAlgorithm(dataset.edges, dataset.nodes, dataset.nodes[0]),
          },
        ];

        algorithms.forEach((algorithm) => {
          const startTime = performance.now();
          const steps = algorithm.run();
          const endTime = performance.now();

          const finalStep = steps[steps.length - 1];

          benchmarkResults.push({
            algorithm: `${algorithm.name} - ${dataset.name}`,
            executionTime: endTime - startTime,
            steps: steps.length,
            edges: finalStep.currentMST.length,
            totalWeight: finalStep.totalWeight,
          });
        });
      });

      setResults(benchmarkResults);
      setHasRun(true);
      toast.success("Performance benchmark completed!");
    } catch (error) {
      console.error("Benchmark failed:", error);
      toast.error("Failed to run performance benchmark.");
    }
  };

  const resetBenchmark = () => {
    setResults([]);
    setHasRun(false);
    toast.info("Benchmark results cleared.");
  };

  const getWinner = (datasetName: string) => {
    const datasetResults = results.filter((result) =>
      result.algorithm.includes(datasetName)
    );

    if (datasetResults.length < 2) {
      return null;
    }

    return datasetResults.reduce((fastest, current) =>
      current.executionTime < fastest.executionTime ? current : fastest
    );
  };

  const formatTime = (time: number) => {
    if (time < 1) {
      return `${(time * 1000).toFixed(2)} μs`;
    }

    return `${time.toFixed(4)} ms`;
  };

  return (
    <div className="mx-auto max-w-6xl space-y-6">
      <Card className="border-2">
        <CardHeader>
          <CardTitle className="font-display">
            Performance Benchmark
          </CardTitle>
          <CardDescription>
            Compare the execution performance of Kruskal's and Prim's
            minimum spanning tree algorithms across different graph sizes.
          </CardDescription>
        </CardHeader>

        <CardContent className="space-y-6">
          <div className="flex flex-wrap gap-3">
            <Button onClick={runBenchmark}>
              <Play className="mr-2 h-4 w-4" />
              Run Benchmark
            </Button>

            <Button onClick={resetBenchmark} variant="outline">
              <RefreshCw className="mr-2 h-4 w-4" />
              Reset
            </Button>
          </div>

          {!hasRun && (
            <div className="rounded-lg border border-dashed p-8 text-center">
              <Trophy className="mx-auto mb-3 h-10 w-10 text-muted-foreground" />
              <p className="font-medium">No benchmark results yet</p>
              <p className="mt-1 text-sm text-muted-foreground">
                Run the benchmark to compare algorithm performance.
              </p>
            </div>
          )}

          {hasRun && (
            <>
              <div className="grid gap-4 md:grid-cols-2">
                {datasets.map((dataset) => {
                  const winner = getWinner(dataset.name);

                  return (
                    <Card key={dataset.name} className="border">
                      <CardHeader>
                        <div className="flex items-center justify-between gap-2">
                          <CardTitle className="text-lg">
                            {dataset.name}
                          </CardTitle>
                          <Badge variant="secondary">
                            {dataset.nodes.length} nodes / {dataset.edges.length} edges
                          </Badge>
                        </div>
                        <CardDescription>
                          Execution time comparison
                        </CardDescription>
                      </CardHeader>

                      <CardContent className="space-y-4">
                        {results
                          .filter((result) =>
                            result.algorithm.includes(dataset.name)
                          )
                          .map((result) => {
                            const isWinner =
                              winner?.algorithm === result.algorithm;

                            return (
                              <div
                                key={result.algorithm}
                                className="space-y-2 rounded-lg border p-3"
                              >
                                <div className="flex items-center justify-between">
                                  <span className="font-semibold">
                                    {result.algorithm.split(" - ")[0]}
                                  </span>

                                  {isWinner && (
                                    <Badge className="bg-primary">
                                      Fastest
                                    </Badge>
                                  )}
                                </div>

                                <div className="text-2xl font-bold tabular-nums">
                                  {formatTime(result.executionTime)}
                                </div>

                                <div className="grid grid-cols-3 gap-2 text-sm">
                                  <div>
                                    <p className="text-muted-foreground">
                                      Steps
                                    </p>
                                    <p className="font-semibold">
                                      {result.steps}
                                    </p>
                                  </div>

                                  <div>
                                    <p className="text-muted-foreground">
                                      MST Edges
                                    </p>
                                    <p className="font-semibold">
                                      {result.edges}
                                    </p>
                                  </div>

                                  <div>
                                    <p className="text-muted-foreground">
                                      Total Weight
                                    </p>
                                    <p className="font-semibold">
                                      {result.totalWeight.toFixed(1)}
                                    </p>
                                  </div>
                                </div>
                              </div>
                            );
                          })}
                      </CardContent>
                    </Card>
                  );
                })}
              </div>

              <Card className="bg-muted/30">
                <CardHeader>
                  <CardTitle className="text-lg">
                    Benchmark Summary
                  </CardTitle>
                  <CardDescription>
                    Execution time comparison across all test datasets.
                  </CardDescription>
                </CardHeader>

                <CardContent>
                  <div className="overflow-x-auto">
                    <table className="w-full text-sm">
                      <thead>
                        <tr className="border-b text-left">
                          <th className="p-3">Algorithm</th>
                          <th className="p-3">Dataset</th>
                          <th className="p-3">Execution Time</th>
                          <th className="p-3">MST Weight</th>
                          <th className="p-3">Steps</th>
                        </tr>
                      </thead>

                      <tbody>
                        {results.map((result) => (
                          <tr
                            key={result.algorithm}
                            className="border-b last:border-0"
                          >
                            <td className="p-3 font-medium">
                              {result.algorithm.split(" - ")[0]}
                            </td>
                            <td className="p-3">
                              {result.algorithm.split(" - ")[1]}
                            </td>
                            <td className="p-3 tabular-nums">
                              {formatTime(result.executionTime)}
                            </td>
                            <td className="p-3 tabular-nums">
                              {result.totalWeight.toFixed(1)}
                            </td>
                            <td className="p-3 tabular-nums">
                              {result.steps}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </CardContent>
              </Card>
            </>
          )}
        </CardContent>
      </Card>
    </div>
  );
};

export default PerformanceBenchmark;
