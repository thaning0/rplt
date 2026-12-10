# Tracking demonstrations

Open [the interactive explorer](tracking.html) in a modern browser with its adjacent `data/` directory. The demonstration includes 162 simulated trajectories, each with an initial estimate and 128 updates.

| View | Description |
| --- | --- |
| Methods | Compare seven methods at the main clutter ratio of 6; four methods are available at all six clutter ratios. |
| Clutter | Compare nominal clutter-to-target count ratios 0, 1, 3, 6, 10 and 16. |
| Shapes | Compare disk, ellipse, rectangle, annulus, L and U. |
| History revisions | Inspect recorded historical registrations before and after revision by RPLT. |

**Trace** shows an individual realization. **Cohort** shows the mean and pointwise 95% confidence intervals over 256 paired realizations at the main condition (method and shape comparisons) or 64 paired realizations per clutter level (clutter comparisons). Position error is Euclidean error for a trace and RMSE for a cohort.

Local geometry panels are centered on the true target position without aligning the estimate to the truth. Return markers are measurements inside the method's acquisition gate; target/clutter labels are for visualization only. The world-trajectory panel retains the actual motion. Failed or unavailable estimates remain visible as such. Playback speed does not represent computation time.

The displayed shape contours, poses and performance curves come from the recorded simulations. Dense polygon contours are simplified for display only.

## Additional views

[Clutter comparison video](clutter-comparison.webm) · [Six-shape acquisition gallery](shape-acquisition.png) · [Project page](../index.html)

**Code and experimental reproduction: coming soon.**
