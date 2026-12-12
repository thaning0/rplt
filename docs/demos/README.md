# Tracking demonstrations

The [project homepage](../index.html) shows five RPLT trajectories with two opposing turns over 176 updates. The shape comparison uses a rectangle, an L and a U at clutter ratio 16. The clutter comparison uses the same rectangle at ratios 0, 6 and 16. Both views use realization 24 and share the rectangle at ratio 16.

The [interactive explorer](tracking.html) shows the steady-rotation benchmark (234 saved trajectories, 128 updates). **RPLT** estimates the target-return rate and homogeneous clutter intensity from the observations. **Known-intensity RPLT** receives their true values. **Constant-rate RPLT** assumes a constant angular rate. In the Methods view, select any combination to compare estimates on the same realization.

| View | Description |
| --- | --- |
| Methods | Compare nine methods at clutter ratio 6. Six are available at all clutter levels. |
| Clutter | Compare nominal clutter-to-target count ratios 0, 1, 3, 6, 10 and 16. |
| Shapes | Compare disk, ellipse, rectangle, annulus, L and U. |
| Constant-rate revisions | Inspect the earlier constant-rate RPLT’s recorded historical registrations before and after revision. |

**Trace** shows realization 24. **Cohort** switches the performance curves to means and pointwise 95% confidence intervals. Methods and Shapes use 256 paired realizations at ratio 6 and 64 elsewhere. Clutter uses the same 64 paired realizations at every level, including ratio 6. The geometry panels continue to show realization 24. Position error is Euclidean error for a trace and RMSE for a cohort.

Local geometry panels are centered on the true target position without aligning the estimate to the truth. Return markers are measurements inside the method's acquisition gate; target/clutter labels are for visualization only. The world-trajectory panel retains the actual motion. Failed or unavailable estimates remain visible as such. Playback speed does not represent computation time.

The displayed shape contours, poses and performance curves come from the recorded simulations. Dense polygon contours are simplified for display only.

## Additional views

[Maneuver shape gallery](../images/maneuver-summary.png) · [Maneuver clutter comparison](../images/maneuver-clutter.png) · [Project page](../index.html)

**Code and experimental reproduction: coming soon.**
