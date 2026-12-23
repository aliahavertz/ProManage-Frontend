
import "./MilestoneProgressChart.css";

interface MilestoneProgress {
  project: string;
  progress: number;
}

interface MilestoneProgressChartProps {
  milestones: MilestoneProgress[];
}

export function MilestoneProgressChart({
  milestones,
}: MilestoneProgressChartProps) {
    milestones.reduce<
      Record<string, { total: number; count: number }>
    >((result, milestone) => {
      if (!result[milestone.project]) {
        result[milestone.project] = {
          total: 0,
          count: 0,
        };
      }

      result[milestone.project].total += milestone.progress;
      result[milestone.project].count += 1;

      return result;
    }, {})
  

  const chartData = Object.entries(
    milestones.reduce<
      Record<string, { total: number; count: number }>
    >((result, milestone) => {
      if (!result[milestone.project]) {
        result[milestone.project] = {
          total: 0,
          count: 0,
        };
      }

      result[milestone.project].total += milestone.progress;
      result[milestone.project].count += 1;

      return result;
    }, {})
  ).map(([project, data]) => ({
    project,
    progress: Math.round(data.total / data.count),
    milestoneCount: data.count,
  }));

  return (
    <section className="milestone-progress-chart">
      <div className="milestone-progress-chart-heading">
        <div>
          <h3>Milestone Completion by Project</h3>
          <p>
            Average completion progress across each project's milestones.
          </p>
        </div>

        <span className="chart-unit">Average progress</span>
      </div>

      <div className="milestone-chart-bars">
        {chartData.map((item) => (
          <div className="milestone-chart-item" key={item.project}>
            <div className="milestone-chart-label">
              <div>
                <strong>{item.project}</strong>
                <span>
                  {item.milestoneCount}{" "}
                  {item.milestoneCount === 1 ? "milestone" : "milestones"}
                </span>
              </div>

              <strong className="milestone-chart-percentage">
                {item.progress}%
              </strong>
            </div>

            <div className="milestone-chart-track">
              <div
                className="milestone-chart-fill"
                style={{ width: `${item.progress}%` }}
              />
            </div>
          </div>
        ))}
      </div>

      {chartData.length === 0 && (
        <p className="milestone-chart-empty">
          No milestone data available yet.
        </p>
      )}
    </section>
  );
}
