# RPLT: Revisable Poisson Likelihood Tracking

**Shape Estimation for Extended Object Tracking in Strong Clutter via Revisable Poisson Likelihoods**

RPLT estimates the shape and motion of extended targets from sequential point measurements in strong clutter. As pose estimates improve, it selectively revises historical likelihood contributions to recover complex shapes, including shapes with holes.

[Project page](docs/index.html) · [Interactive tracking explorer](docs/demos/tracking.html) · [Demonstration guide](docs/demos/README.md)

![Overview of revisable Poisson likelihoods](docs/images/rplt-overview.png)

## Results

![Online L-shape estimation at three clutter levels](docs/demos/clutter-comparison.gif)

Online estimation from a common circular prior at nominal clutter-to-target count ratios 0, 6 and 16.

![Shape acquisition across six target geometries](docs/demos/shape-acquisition.png)

The interactive explorer compares six shapes, six clutter levels and seven tracking methods. It includes individual trajectories, population-level accuracy curves and historical registration revisions. Download the repository and open `docs/index.html` in a modern browser; no installation is required.

## Code and experiments

**Coming soon.** The current release provides visualizations of the experimental results. The tracker implementation, experiment scripts and full reproduction package are planned for a later release.

## Citation

Please cite the accompanying manuscript. See [CITATION.cff](CITATION.cff).

## License

The released experimental data, results, original figures, animations, and visualization materials are licensed under the [Creative Commons Attribution 4.0 International License (CC BY 4.0)](https://creativecommons.org/licenses/by/4.0/). See [LICENSE](LICENSE) for the full license text.

This license applies to the data and original visual content, including the experimental data embedded in the interactive explorer. It does not extend to the underlying algorithm implementations, experiment scripts, unreleased source code, website or visualization software, the manuscript text, or third-party materials.
