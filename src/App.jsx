import { useState } from "react";

function App() {
  const [mean, setMean] = useState(0);
  const [stdDev, setStdDev] = useState(1);
  const [xValue, setXValue] = useState(0);
  const [result, setResult] = useState(null);

  const standardPdf = (t) => Math.exp(-0.5 * t * t) / Math.sqrt(2 * Math.PI);

  const simpsonIntegral = (f, a, b, n = 2000) => {
    if (n <= 0) return 0;
    if (n % 2 === 1) n++;
    const h = (b - a) / n;
    let s = f(a) + f(b);
    for (let i = 1; i < n; i++) {
      const x = a + i * h;
      s += (i % 2 === 0 ? 2 : 4) * f(x);
    }
    return (s * h) / 3;
  };

  const calculateNormalDistribution = () => {
    if (!isFinite(mean) || !isFinite(stdDev) || !isFinite(xValue)) {
      setResult({ error: "ورودی نامعتبر است" });
      return;
    }
    if (stdDev <= 0) {
      setResult({ error: "انحراف معیار باید بزرگتر از صفر باشد" });
      return;
    }

    const z = (xValue - mean) / stdDev;

    const limit = 8;
    let cdf;
    if (z <= -limit) {
      cdf = 0;
    } else if (z >= limit) {
      cdf = 1;
    } else {
      cdf = simpsonIntegral(standardPdf, -limit, z, 2000);
    }

    setResult({
      z: z.toFixed(4),
      probability: cdf.toFixed(6),
    });
  };

  return (
    <>
      <div
        className="m-0 flex flex-col items-center justify-center h-screen w-screen gap-10"
        dir="rtl"
      >
        <h2 className="text-2xl">پروژه آمار و احتمال استاد بیاتی</h2>
        <div className="bg-gray-100 p-10 rounded-lg shadow-lg w-96">
          <div className="flex flex-col gap-6">
            <div>
              <label className="block text-sm font-medium mb-2">
                میانگین (μ)
              </label>
              <input
                type="number"
                value={mean}
                onChange={(e) => setMean(parseFloat(e.target.value))}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg"
              />
            </div>

            <div>
              <label className="block text-sm font-medium mb-2">
                انحراف معیار (σ)
              </label>
              <input
                type="number"
                value={stdDev}
                onChange={(e) => setStdDev(parseFloat(e.target.value))}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg"
              />
            </div>

            <div>
              <label className="block text-sm font-medium mb-2">مقدار X</label>
              <input
                type="number"
                value={xValue}
                onChange={(e) => setXValue(parseFloat(e.target.value))}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg"
              />
            </div>

            <button
              onClick={calculateNormalDistribution}
              className="w-full bg-blue-500 text-white py-2 rounded-lg hover:bg-blue-600"
            >
              محاسبه
            </button>

            {result && (
              <div className="mt-4 p-4 bg-blue-50 rounded-lg">
                {result.error ? (
                  <p className="text-sm text-red-600">{result.error}</p>
                ) : (
                  <>
                    <p className="text-sm">
                      احتمال تجمعی: {result.probability}
                    </p>
                  </>
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    </>
  );
}

export default App;
