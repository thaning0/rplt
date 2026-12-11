# Tracking demonstrations

The [project homepage](../index.html) presents five fixed realizations of the current RPLT on CV–CT–CV–CT–CV trajectories (176 updates), including two opposing turns, three target geometries at clutter ratio 16, and a rectangle at ratios 0, 6 and 16. The local views, world trajectories and performance curves are synchronized.

The [interactive explorer](tracking.html) retains the steady-rotation benchmark (198 saved trajectories, 128 updates). RPLT denotes the current six-state tracker; constant-rate RPLT denotes the earlier implementation. Open either page in a modern browser with its adjacent `data/` directory.

| View | Description |
| --- | --- |
| Methods | Compare eight methods at the main clutter ratio of 6; five methods are available at every clutter ratio. |
| Clutter | Compare nominal clutter-to-target count ratios 0, 1, 3, 6, 10 and 16. |
| Shapes | Compare disk, ellipse, rectangle, annulus, L and U. |
| Constant-rate revisions | Inspect the earlier constant-rate RPLT’s recorded historical registrations before and after revision. |

**Trace** shows an individual realization. **Cohort** shows the mean and pointwise 95% confidence intervals over 256 paired realizations at the main condition (method and shape comparisons) or 64 paired realizations per clutter level (clutter comparisons). Position error is Euclidean error for a trace and RMSE for a cohort.

Local geometry panels are centered on the true target position without aligning the estimate to the truth. Return markers are measurements inside the method's acquisition gate; target/clutter labels are for visualization only. The world-trajectory panel retains the actual motion. Failed or unavailable estimates remain visible as such. Playback speed does not represent computation time.

The displayed shape contours, poses and performance curves come from the recorded simulations. Dense polygon contours are simplified for display only.

## Additional views

[Maneuver shape gallery](../images/maneuver-summary.png) · [Maneuver clutter comparison](../images/maneuver-clutter.png) · [Project page](../index.html)

**Code and experimental reproduction: coming soon.**
