# RPLT: Revisable Poisson Likelihood Tracking

**Shape Estimation for Extended Object Tracking in Strong Clutter via Revisable Poisson Likelihoods**

RPLT estimates an extended target’s shape and motion from point measurements in strong clutter. It learns both the target-return rate and the clutter intensity from the measurements. As pose estimates improve, it revisits earlier scans to recover details such as the hole in an annulus.

[Project page](https://thaning0.github.io/rplt/) · [Interactive tracking explorer](https://thaning0.github.io/rplt/demos/tracking.html) · [Demonstration guide](docs/demos/README.md)

## Method

Each motion hypothesis maintains separate maps of registered returns and gate coverage. When a scan’s estimated pose changes, RPLT replaces that scan’s contribution to both maps. Counts from three regions of the acquisition gate inform the intensity estimates. The hypotheses compete on how well they predict the next scan.

[![RPLT revises a historical scan, updates each hypothesis’s shape and intensity estimates, and compares predictions](docs/images/rplt-overview.png)](docs/images/native_overview.svg)

## Representative results

[![RPLT tracking during straight motion and two opposing turns](docs/images/maneuver-tracking.gif)](https://thaning0.github.io/rplt/)

The rectangle, L and U start from a circular shape estimate and undergo two turns in opposite directions. The animation shows all 176 updates for one realization per shape at a nominal clutter-to-target count ratio of 16. Click the animation to explore the trajectories.

Across all seven maneuver conditions, RPLT achieves higher mean world-coordinate intersection over union (IoU) and lower capped position RMSE than constant-rate RPLT and RM-VB. The curves below show the rectangle at clutter ratio 16 over 16 paired realizations.

![Mean IoU and capped position RMSE during the two turns, with pointwise 95% confidence bands](docs/images/maneuver-performance.svg)

[Shape estimates at the ends of the motion phases](docs/images/maneuver-summary.png) · [Maneuvering-target clutter comparison](docs/images/maneuver-clutter.png)

In the [steady-rotation benchmark](https://thaning0.github.io/rplt/demos/tracking.html), mean IoU at clutter ratio six is **0.639** for RPLT, **0.644** for known-intensity RPLT, **0.638** for constant-rate RPLT and **0.363** for RM-VB. These means cover scans 1–128 and 256 paired realizations of each of six shapes.

To explore the results offline, download the repository and open `docs/index.html` in a modern browser.

## Code and experiments

This is the official project and experimental reproduction repository for RPLT. The current release provides experimental results and interactive visualizations. The tracker implementation, experiment scripts and reproduction instructions will be released here. **Code coming soon.**

## Citation

Please cite the accompanying manuscript. See [CITATION.cff](CITATION.cff).

## License

The released experimental data, results, original figures, animations, and visualization materials are licensed under the [Creative Commons Attribution 4.0 International License (CC BY 4.0)](https://creativecommons.org/licenses/by/4.0/). See [LICENSE](LICENSE) for the full license text.

This license applies to the data and original visual content, including the experimental data embedded in the interactive explorer. It does not extend to the underlying algorithm implementations, experiment scripts, unreleased source code, website or visualization software, the manuscript text, or third-party materials.
