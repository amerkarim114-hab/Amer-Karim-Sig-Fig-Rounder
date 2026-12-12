#include <algorithm>
#include <iostream>
#include <regex>
#include <sstream>
#include <stdexcept>
#include <string>

struct Rounded { std::string coefficient; int exponent; std::size_t count; std::string decimal; };

Rounded round_significant(const std::string& value, int precision) {
    static const std::regex grammar(R"(([+-]?)([0-9]+(?:\.[0-9]*)?|\.[0-9]+)(?:[eE]([+-]?[0-9]{1,4}))?)");
    std::smatch match;
    if (value.size() > 260 || precision < 1 || precision > 30 || !std::regex_match(value,match,grammar))
        throw std::invalid_argument("INVALID_INPUT");
    const std::string mantissa=match[2], negative=match[1]=="-" ? "-" : "";
    const int offset=match[3].matched ? std::stoi(match[3]) : 0;
    const auto dot=mantissa.find('.');
    const std::size_t whole=dot==std::string::npos ? mantissa.size() : dot;
    std::string combined=mantissa;
    if (dot!=std::string::npos) combined.erase(dot,1);
    if (offset < -1000 || offset > 1000 || combined.size() > 200) throw std::invalid_argument("INVALID_INPUT");
    const auto first=combined.find_first_not_of('0');
    if (first==std::string::npos) {
        const auto zero=precision==1 ? std::string("0") : "0."+std::string(precision-1,'0');
        return {zero,0,std::max<std::size_t>(1,combined.size()-whole),zero};
    }
    const auto significant=combined.substr(first);
    const std::size_t count=dot!=std::string::npos || match[3].matched ? significant.size() : significant.find_last_not_of('0')+1;
    int exponent=offset+static_cast<int>(whole)-static_cast<int>(first)-1;
    std::string rounded=significant.substr(0,precision);
    rounded.resize(precision,'0');
    if (significant.size()>static_cast<std::size_t>(precision) && significant[precision]>='5') {
        int i=precision-1;
        while (i>=0 && rounded[i]=='9') rounded[i--]='0';
        if (i<0) {rounded[0]='1'; ++exponent;} else ++rounded[i];
    }
    const std::string coefficient=negative+rounded.substr(0,1)+(precision>1 ? "."+rounded.substr(1) : "");
    const int point=exponent+1;
    std::string decimal;
    if (point<=-80 || point>80) decimal=coefficient+"e"+std::to_string(exponent);
    else if (point<=0) decimal=negative+"0."+std::string(-point,'0')+rounded;
    else if (point>=precision) decimal=negative+rounded+std::string(point-precision,'0');
    else decimal=negative+rounded.substr(0,point)+"."+rounded.substr(point);
    return {coefficient,exponent,count,decimal};
}

void run_line(const std::string& line) {
    std::istringstream read(line);
    std::string value,precision,extra;
    if (!(read >> value)) return;
    static const std::regex digits("[0-9]{1,2}");
    try {
        if (!(read >> precision) || (read >> extra) || !std::regex_match(precision,digits))
            throw std::invalid_argument("INVALID_INPUT");
        const auto result=round_significant(value,std::stoi(precision));
        std::cout << "OK " << result.coefficient << ' ' << result.exponent << ' ' << result.count << ' ' << result.decimal << '\n';
    } catch(const std::invalid_argument&) {std::cout << "ERROR INVALID_INPUT\n";}
}

int main(int argc,char* argv[]) {
    if (argc>1) {
        std::string line=argv[1];
        for (int i=2;i<argc;++i) line+=std::string(" ")+argv[i];
        run_line(line);
    } else for (std::string line;std::getline(std::cin,line);) run_line(line);
}
