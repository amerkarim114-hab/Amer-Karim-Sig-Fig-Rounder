import java.io.BufferedReader;
import java.io.IOException;
import java.io.InputStreamReader;
import java.util.regex.Pattern;

public final class Sig {
    private static final Pattern NUMBER=Pattern.compile("([+-]?)([0-9]+(?:\\.[0-9]*)?|\\.[0-9]+)(?:[eE]([+-]?[0-9]{1,4}))?");

    public static String[] roundSignificant(String value,int precision) {
        var match=NUMBER.matcher(value);
        if (precision<1 || precision>30 || value.length()>260 || !match.matches())
            throw new IllegalArgumentException("INVALID_INPUT");
        String mantissa=match.group(2), explicit=match.group(3);
        String negative=match.group(1).equals("-") ? "-" : "";
        int dot=mantissa.indexOf('.'), whole=dot<0 ? mantissa.length() : dot;
        int offset=explicit==null ? 0 : Integer.parseInt(explicit);
        String combined=mantissa.replace(".","");
        if (Math.abs(offset)>1000 || combined.length()>200) throw new IllegalArgumentException("INVALID_INPUT");
        int first=0;
        while (first<combined.length() && combined.charAt(first)=='0') first++;
        if (first==combined.length()) {
            String zero=precision==1 ? "0" : "0."+"0".repeat(precision-1);
            return new String[] {zero,"0",Integer.toString(Math.max(1,combined.length()-whole)),zero};
        }
        String significant=combined.substring(first);
        int count=dot>=0 || explicit!=null ? significant.length() : significant.replaceFirst("0+$","").length();
        int exponent=offset+whole-first-1;
        char[] round=(significant+"0".repeat(precision)).substring(0,precision).toCharArray();
        if (significant.length()>precision && significant.charAt(precision)>='5') {
            int i=precision-1;
            while (i>=0 && round[i]=='9') round[i--]='0';
            if (i<0) {round[0]='1'; exponent++;} else round[i]++;
        }
        String rounded=new String(round);
        String coefficient=negative+round[0]+(precision>1 ? "."+rounded.substring(1) : "");
        int point=exponent+1;
        String decimal;
        if (point<=-80 || point>80) decimal=coefficient+"e"+exponent;
        else if (point<=0) decimal=negative+"0."+"0".repeat(-point)+rounded;
        else if (point>=precision) decimal=negative+rounded+"0".repeat(point-precision);
        else decimal=negative+rounded.substring(0,point)+"."+rounded.substring(point);
        return new String[] {coefficient,Integer.toString(exponent),Integer.toString(count),decimal};
    }

    private static void runLine(String line) {
        if (line.isBlank()) return;
        try {
            String[] parts=line.trim().split("\\s+");
            if (parts.length!=2 || !parts[1].matches("[0-9]{1,2}")) throw new IllegalArgumentException("INVALID_INPUT");
            System.out.println("OK "+String.join(" ",roundSignificant(parts[0],Integer.parseInt(parts[1]))));
        } catch (IllegalArgumentException error) {System.out.println("ERROR INVALID_INPUT");}
    }

    public static void main(String[] args) throws IOException {
        if (args.length>0) runLine(String.join(" ",args));
        else {
            BufferedReader in=new BufferedReader(new InputStreamReader(System.in));
            for (String line;(line=in.readLine())!=null;) runLine(line);
        }
    }
}
