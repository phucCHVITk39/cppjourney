// @ts-ignore
import * as cheerio from 'cheerio'
// @ts-ignore
import * as axios from 'axios'
import {createClient} from "@supabase/supabase-js";
// @ts-ignore

// @ts-ignore
const cheerio = require('cheerio')
// @ts-ignore
const axios = require('axios')
// @ts-ignore

const 

async function main(html) {
    const $ = cheerio.load(html)
    // @ts-ignore
    const out = $('.submission-row').each((index,el) => {
        const title = $(el).find('.score').text()
        const link = $(el).find('.name').find('a').attr('href')
        const codeProblem = link.substring(9,link.length)
        const username = $(el).find('.user').find('a').text()
        console.log(`${index + 1}: ${title} - ${codeProblem} - ${username}`)
    });
    console.log(out)
// @ts-ignore
    //fs.writeFileSync('kiem_tra.html', html, 'utf-8');
}
// @ts-ignore
LoginAndGet("phucvctvn3","taotenlaphuc123@")

// @ts-ignore