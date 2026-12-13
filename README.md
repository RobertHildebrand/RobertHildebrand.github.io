# Robert Hildebrand

[Browse the research catalog](https://roberthildebrand.github.io/AI-papers/) · [Paper sources](https://github.com/RobertHildebrand/AI-papers)

The homepage and the AI-papers page share a catalog. To add a paper, edit [papers.py](AI-papers/_catalog/papers.py). Index selected statements in [results.py](AI-papers/_catalog/results.py). Keep the source revision pinned and verify the line ranges when updating it. The first two entries for each paper are also displayed in the paper catalog. Run the following from the site repository root with Python 3.9 or newer.

```sh
cd AI-papers
python3 -B _catalog/build.py
```

Commit both generated HTML files. The build also produces the vector illustration from the signed permutations of (2, 1, 1). CSS and JavaScript are shared between both pages. The papers and verification code live in the separate AI-papers repository.
