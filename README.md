# RPLT: Revisable Poisson Likelihood Tracking

**Shape Estimation for Extended Object Tracking in Strong Clutter via Revisable Poisson Likelihoods**

RPLT estimates the shape and motion of extended targets from sequential point measurements in strong clutter. As pose estimates improve, it selectively revises historical likelihood contributions to recover complex shapes, including shapes with holes.

[Project page](docs/index.html) · [Interactive tracking explorer](docs/demos/tracking.html) · [Demonstration guide](docs/demos/README.md)

## Representative results

![RPLT tracking during straight motion and two opposing turns](docs/images/maneuver-summary.png)

Online motion and shape estimation during CV–CT–CV–CT–CV motion in strong clutter (nominal clutter-to-target count ratio 16). The initial shape estimate is circular.

![Maneuvering-target performance](docs/images/maneuver-performance.svg)

The project page includes interactive maneuver playback, shape estimates, world trajectories, IoU and position-error curves, plus a comparison at three clutter levels. The separate explorer retains the steady-rotation experiment with six geometries and six clutter levels, including the current RPLT and the earlier constant-rate tracker as a comparator. Download the repository and open `docs/index.html` in a modern browser; no installation is required.

## Method

RPLT estimates position, velocity, orientation and angular rate jointly, selectively revises historical likelihood contributions, and maintains competing motion hypotheses.

![Revisable likelihood mechanism](docs/images/native_overview.svg)

## Code and experiments

**Coming soon.** The current release provides visualizations of the experimental results. The tracker implementation, experiment scripts and full reproduction package are planned for a later release.

## Citation

Please cite the accompanying manuscript. See [CITATION.cff](CITATION.cff).

## License

The released experimental data, results, original figures, animations, and visualization materials are licensed under the [Creative Commons Attribution 4.0 International License (CC BY 4.0)](https://creativecommons.org/licenses/by/4.0/). See [LICENSE](LICENSE) for the full license text.

This license applies to the data and original visual content, including the experimental data embedded in the interactive explorer. It does not extend to the underlying algorithm implementations, experiment scripts, unreleased source code, website or visualization software, the manuscript text, or third-party materials.
