class APIFeatures {

    constructor(query, queryString) {

        this.query = query;

        this.queryString = queryString;
    }



    search() {

        const keyword = this.queryString.search
        ? {
            title: {
                $regex: this.queryString.search,
                $options: "i"
            }
        }
        : {};

        this.query = this.query.find(keyword);

        return this;
    }



    filter() {

        const queryCopy = { ...this.queryString };

        const removeFields = [
            "search",
            "page",
            "limit",
            "sort"
        ];

        removeFields.forEach((key) => {
            delete queryCopy[key];
        });

        this.query = this.query.find(queryCopy);

        return this;
    }



    pagination(resultPerPage) {

        const currentPage =
            Number(this.queryString.page) || 1;

        const skip =
            resultPerPage * (currentPage - 1);

        this.query = this.query
        .limit(resultPerPage)
        .skip(skip);

        return this;
    }



    sorting() {

        if (this.queryString.sort === "latest") {

            this.query = this.query.sort({
                createdAt: -1
            });

        } else {

            this.query = this.query.sort({
                createdAt: 1
            });

        }

        return this;
    }
}

module.exports = APIFeatures;