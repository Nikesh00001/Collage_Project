import axios from "axios";
import * as cheerio from "cheerio";

export const scrapePage = async(url)=>{
    const response =await axios.get(url);

    const $=cheerio.load(response.data);

    const title =$("title").text().trim();

    const text= $("body").text().replace(/\s+/g, " ")
        .trim();

        return
        {
            url,
            title,
            text
        };
};