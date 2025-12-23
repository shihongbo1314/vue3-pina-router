import days from 'dayjs'

export function dateChange(date, type = 'YYYY年MM月DD日') {
    const year = new Date().getFullYear()
    const curDate = days(year + '01-01')
    return days(curDate).add(date, 'day').subtract(1, 'day').format(type)
}
export function DateGrid(date, type) {
    var year = date.getFullYear();
    var month = date.getMonth() + 1;
    var day = date.getDate();
    var hours = date.getHours();
    var minute = date.getMinutes();
    var secend = date.getSeconds();
    var week = date.getDay();

    var grid = function (num) {
        if (parseInt(num) > 9) {
            return num;
        } else {
            return "0" + num;
        }
    }

    var getWeek = function (num) {
        switch (num) {
            case 0:
                return "周日";
            case 1:
                return "周一";
            case 2:
                return "周二";
            case 3:
                return "周三";
            case 4:
                return "周四";
            case 5:
                return "周五";
            case 6:
                return "周六";
        }
    }

    type = type.replace("yyyy", year);
    type = type.replace("MM", grid(month));
    type = type.replace("dd", grid(day));
    type = type.replace("HH", grid(hours));
    type = type.replace("mm", grid(minute));
    type = type.replace("ss", grid(secend));
    type = type.replace("ww", getWeek(week));

    type = type.replace("M", month);
    type = type.replace("d", day);
    type = type.replace("H", hours);
    type = type.replace("m", minute);
    type = type.replace("s", secend);
    type = type.replace("w", week);

    return type
}

// 根据日期格式返回对应的时间
export function getDate(date, type = 'day', isTime = 'start') {
    switch (type) {
        case 'day':
            return days(date).format('YYYY-MM-DD')
        case 'week':
            if (isTime === 'start') {
                return days(date).startOf('week').add(1, 'day').format('YYYY-MM-DD');
            } else {
                return days(date).endOf('week').format('YYYY-MM-DD');
            }
        case 'period':
            const dayOfMonth = days(date).date();
            if (isTime === 'start') {
                if (dayOfMonth <= 10) {
                    return days(date).date(1).format('YYYY-MM-DD');
                } else if (dayOfMonth <= 20) {
                    return days(date).date(11).format('YYYY-MM-DD');
                } else {
                    return days(date).date(21).format('YYYY-MM-DD');
                }
            } else {
                if (dayOfMonth <= 10) {
                    return days(date).date(10).format('YYYY-MM-DD');
                } else if (dayOfMonth <= 20) {
                    return days(date).date(20).format('YYYY-MM-DD');
                } else {
                    return days(date).date(30).format('YYYY-MM-DD');
                }
            }
        case 'month':
            if (isTime === 'start') {
                return days(date).startOf('month').format('YYYY-MM-DD');
            } else {
                return days(date).endOf('month').format('YYYY-MM-DD');
            }
        case 'season':
            if (isTime === 'start') {
                return days(date).month(Math.floor(days(date).month() / 3) * 3).format('YYYY-MM-DD');
            } else {
                return days(date).month(Math.floor(days(date).month() / 3) * 3 + 2).endOf('month').format('YYYY-MM-DD');
            }
        case 'year':
            if (isTime === 'start') {
                return days(date).startOf('year').format('YYYY-MM-DD');
            } else {
                return days(date).endOf('year').format('YYYY-MM-DD');
            }
        default:
            return days(date).format('YYYY-MM-DD')
    }
}