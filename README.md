# RPLT: Revisable Poisson Likelihood Tracking

**Shape Estimation for Extended Object Tracking in Strong Clutter via Revisable Poisson Likelihoods**

RPLT estimates the shape and motion of extended targets from sequential point measurements in strong clutter. As pose estimates improve, it selectively revises historical likelihood contributions to recover complex shapes, including shapes with holes.

[Project page](https://thaning0.github.io/rplt/) · [Interactive tracking explorer](https://thaning0.github.io/rplt/demos/tracking.html) · [Demonstration guide](docs/demos/README.md)

## Method

RPLT estimates position, velocity, orientation and angular rate jointly, selectively revises historical likelihood contributions, and maintains competing motion hypotheses.

[![RPLT method overview: joint motion estimation, historical likelihood revision, and competing motion hypotheses](docs/images/rplt-overview.png)](docs/images/native_overview.svg)

## Representative results

[![RPLT tracking during straight motion and two opposing turns](docs/images/maneuver-tracking.gif)](https://thaning0.github.io/rplt/)

Online motion and shape estimation of rectangle, L-shaped and U-shaped targets during CV–CT–CV–CT–CV motion in strong clutter (nominal clutter-to-target count ratio 16). All 176 updates are shown from a circular prior. Click the animation to explore the interactive results.

![Maneuvering-target performance](docs/images/maneuver-performance.svg)

[Shape estimates at the ends of the motion phases](docs/images/maneuver-summary.png) · [Maneuvering-target clutter comparison](docs/images/maneuver-clutter.png)

The project page includes interactive maneuver playback, shape estimates, world trajectories, IoU and position-error curves, plus a comparison at three clutter levels. The separate explorer retains the steady-rotation experiment with six geometries and six clutter levels, including the current RPLT and the earlier constant-rate tracker as a comparator. Download the repository and open `docs/index.html` in a modern browser; no installation is required.

## Code and experiments

This is the official project and experimental reproduction repository for RPLT. The current release provides experimental results and interactive visualizations. The tracker implementation, experiment scripts and reproduction instructions will be released here. **Code coming soon.**

## Citation

Please cite the accompanying manuscript. See [CITATION.cff](CITATION.cff).

## License

The released experimental data, results, original figures, animations, and visualization materials are licensed under the [Creative Commons Attribution 4.0 International License (CC BY 4.0)](https://creativecommons.org/licenses/by/4.0/). See [LICENSE](LICENSE) for the full license text.

This license applies to the data and original visual content, including the experimental data embedded in the interactive explorer. It does not extend to the underlying algorithm implementations, experiment scripts, unreleased source code, website or visualization software, the manuscript text, or third-party materials.
